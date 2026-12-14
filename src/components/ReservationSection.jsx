import { useEffect, useMemo, useRef, useState } from 'react';
import { CONFIG, SCRIPT_URL } from '../data/config';
import {
  buildBookingWhatsAppMessage,
  buildWhatsAppUrl,
  cleanIndianPhone,
  formatLocalISODate,
  formatReadableDate,
  formatTime12h,
  generateTimeSlots,
} from '../utils/helpers';

export default function ReservationSection({
  mode,
  onModeChange,
  preselectedEvent,
  preselectedSeating,
}) {
  const { minDate, maxDate } = useMemo(() => {
    const today = new Date();
    const max = new Date();
    max.setDate(today.getDate() + 90);
    return {
      minDate: formatLocalISODate(today),
      maxDate: formatLocalISODate(max),
    };
  }, []);

  // Common fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(minDate);
  const [honeypot, setHoneypot] = useState('');

  // Book a table fields
  const timeSlots = useMemo(() => generateTimeSlots(date), [date]);
  const firstAvailableSlot = useMemo(
    () => timeSlots.find((s) => !s.disabled)?.value || '',
    [timeSlots]
  );
  const [time, setTime] = useState(firstAvailableSlot);
  const [guests, setGuests] = useState('2');
  const [seating, setSeating] = useState('Any');
  const [occasion, setOccasion] = useState('None');
  const [tableNotes, setTableNotes] = useState('');

  // Event enquiry fields
  const [eventType, setEventType] = useState(CONFIG.EVENT_TYPES[0].name);
  const [eventGuests, setEventGuests] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [eventDetails, setEventDetails] = useState('');

  // Form state
  const [errors, setErrors] = useState({});
  const [submitErrorPayload, setSubmitErrorPayload] = useState(null);
  const [confirmedPayload, setConfirmedPayload] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const eventTypeRef = useRef(null);
  const nameRef = useRef(null);

  // Keep time slot valid when date changes
  useEffect(() => {
    const currentSlot = timeSlots.find((s) => s.value === time);
    if (!currentSlot || currentSlot.disabled) {
      setTime(firstAvailableSlot);
    }
  }, [date, timeSlots, firstAvailableSlot, time]);

  // Sync external preselected event type from Events section
  useEffect(() => {
    if (preselectedEvent) {
      setEventType(preselectedEvent);
      setConfirmedPayload(null);
      setSubmitErrorPayload(null);
      setErrors({});
      setTimeout(() => eventTypeRef.current?.focus({ preventScroll: true }), 450);
    }
  }, [preselectedEvent]);

  // Sync external preselected seating from Bar section
  useEffect(() => {
    if (preselectedSeating) {
      setSeating(preselectedSeating);
      setConfirmedPayload(null);
      setSubmitErrorPayload(null);
      setErrors({});
    }
  }, [preselectedSeating]);

  const handleTabSwitch = (nextMode) => {
    onModeChange(nextMode);
    setConfirmedPayload(null);
    setSubmitErrorPayload(null);
    setErrors({});
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setDate(minDate);
    setHoneypot('');
    setGuests('2');
    setSeating('Any');
    setOccasion('None');
    setTableNotes('');
    setEventType(CONFIG.EVENT_TYPES[0].name);
    setEventGuests('');
    setEventTime('');
    setEventDetails('');
    setErrors({});
    setSubmitErrorPayload(null);
    setConfirmedPayload(null);
    setTimeout(() => nameRef.current?.focus(), 50);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silently ignore bots filling hidden honeypot
    if (honeypot.trim().length > 0) return;

    const nextErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const cleanedPhone = cleanIndianPhone(trimmedPhone);

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!cleanedPhone) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number (with or without +91).';
    }
    if (!date || date < minDate || date > maxDate) {
      nextErrors.date = 'Please select a valid date within the next 90 days.';
    }

    let payload = null;

    if (mode === 'table') {
      const guestCount = parseInt(guests, 10);
      if (!time) {
        nextErrors.time = "Please choose an available time slot (or pick tomorrow's date).";
      }
      if (isNaN(guestCount) || guestCount < 1 || guestCount > 12) {
        nextErrors.guests = 'Please select between 1 and 12 guests.';
      }

      const noteParts = [];
      if (seating && seating !== 'Any') noteParts.push(`Seating: ${seating}`);
      const cleanNotes = tableNotes.trim().slice(0, 200);
      if (cleanNotes) noteParts.push(cleanNotes);

      payload = {
        type: 'Table booking',
        name: trimmedName,
        phone: cleanedPhone || trimmedPhone,
        date,
        time: time ? formatTime12h(time) : '',
        guests: guestCount,
        occasion: occasion === 'None' ? '' : occasion,
        notes: noteParts.join(' · '),
        website: '',
        source: 'website',
      };
    } else {
      const approxGuests = parseInt(eventGuests.trim(), 10);
      if (!eventType) {
        nextErrors.eventType = 'Please select an event type.';
      }
      if (isNaN(approxGuests) || approxGuests < 1 || approxGuests > 500) {
        nextErrors.eventGuests = 'Please enter an approximate guest count (1–500).';
      }

      payload = {
        type: 'Event enquiry',
        name: trimmedName,
        phone: cleanedPhone || trimmedPhone,
        date,
        time: eventTime.trim().slice(0, 60),
        guests: approxGuests,
        occasion: eventType,
        notes: eventDetails.trim().slice(0, 300),
        website: '',
        source: 'website',
      };
    }

    setErrors(nextErrors);
    setSubmitErrorPayload(null);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      const fieldMap = {
        name: 'res-name',
        phone: 'res-phone',
        date: 'res-date',
        time: 'table-time',
        guests: 'table-guests',
        eventType: 'event-type',
        eventGuests: 'event-guests',
      };
      document.getElementById(fieldMap[firstKey])?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      if (!navigator.onLine) {
        throw new Error('Offline');
      }

      if (SCRIPT_URL === 'PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
        console.warn(
          '[The Devicos Demo] SCRIPT_URL is still the placeholder. Running reservation success flow in demo mode. Payload:',
          payload
        );
        await new Promise((resolve) => setTimeout(resolve, 450));
        setConfirmedPayload(payload);
      } else {
        await fetch(SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        setConfirmedPayload(payload);
      }
    } catch (err) {
      console.error('Reservation submission failed:', err);
      setSubmitErrorPayload(payload);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reservations" className="py-16 sm:py-20 bg-sand-light">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-terracotta-btn font-bold mb-2">Reservations</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-pine mb-2">Book your table or plan an event</h2>
          <p className="text-charcoal/80 text-base">
            Quick requests — our Mall Road team will confirm directly via call or WhatsApp.
          </p>
        </div>

        <div className="bg-warmwhite rounded-3xl shadow-soft border border-sand p-5 sm:p-8">
          {/* Two Tabs */}
          <div
            className="grid grid-cols-2 gap-2 p-1.5 bg-sand-light rounded-full border border-sand mb-7"
            role="tablist"
            aria-label="Reservation type"
          >
            <button
              id="tab-table"
              type="button"
              role="tab"
              aria-selected={mode === 'table'}
              aria-controls="panel-table"
              onClick={() => handleTabSwitch('table')}
              className={`min-h-[44px] rounded-full text-sm sm:text-base transition-colors ${
                mode === 'table'
                  ? 'bg-pine text-warmwhite font-bold shadow-sm'
                  : 'text-pine font-semibold hover:bg-warmwhite/70'
              }`}
            >
              Book a table
            </button>
            <button
              id="tab-event"
              type="button"
              role="tab"
              aria-selected={mode === 'event'}
              aria-controls="panel-event"
              onClick={() => handleTabSwitch('event')}
              className={`min-h-[44px] rounded-full text-sm sm:text-base transition-colors ${
                mode === 'event'
                  ? 'bg-pine text-warmwhite font-bold shadow-sm'
                  : 'text-pine font-semibold hover:bg-warmwhite/70'
              }`}
            >
              Event enquiry
            </button>
          </div>

          {/* Live Status / Error Fallback Region */}
          <div aria-live="polite" className="mb-4">
            {submitErrorPayload && (
              <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900 space-y-3">
                <p className="font-semibold">
                  We could not submit your request right now (please check your internet connection). You can send the exact details directly on WhatsApp so our team receives it immediately:
                </p>
                <a
                  href={buildWhatsAppUrl(buildBookingWhatsAppMessage(submitErrorPayload))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-5 py-2.5 text-sm inline-flex items-center justify-center"
                >
                  Send via WhatsApp
                </a>
              </div>
            )}
          </div>

          {confirmedPayload ? (
            /* Confirmation Card */
            <div aria-live="polite">
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-full bg-pine-soft text-pine flex items-center justify-center mx-auto mb-3">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-pine">Request received</h3>
                <p className="text-charcoal/80 text-sm sm:text-base mt-1">
                  Our team will confirm shortly by call or WhatsApp.
                </p>
              </div>

              <dl className="bg-sand-light/70 rounded-2xl border border-sand p-4 sm:p-5 space-y-2.5 text-sm mb-6">
                {[
                  ['Request type', confirmedPayload.type],
                  ['Name', confirmedPayload.name],
                  ['Phone', confirmedPayload.phone],
                  ['Date', formatReadableDate(confirmedPayload.date)],
                  ['Time', confirmedPayload.time || 'Flexible / To be discussed'],
                  ['Guests', String(confirmedPayload.guests)],
                  [
                    confirmedPayload.type === 'Event enquiry' ? 'Event type' : 'Occasion',
                    confirmedPayload.occasion || 'None',
                  ],
                  ['Notes', confirmedPayload.notes || 'None'],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-sand/60 last:border-0 pb-2 last:pb-0"
                  >
                    <dt className="text-charcoal/65 font-medium">{label}</dt>
                    <dd className="text-charcoal font-semibold sm:text-right break-words">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(buildBookingWhatsAppMessage(confirmedPayload))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto px-6 py-3 text-sm sm:text-base inline-flex items-center justify-center gap-2"
                >
                  Confirm on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-secondary w-full sm:w-auto px-6 py-3 text-sm sm:text-base inline-flex items-center justify-center"
                >
                  Make another request
                </button>
              </div>
            </div>
          ) : (
            /* Booking / Enquiry Form */
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Hidden Honeypot */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="hp-website">Website</label>
                <input
                  id="hp-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Common Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="res-name" className="block text-sm font-semibold text-charcoal mb-1.5">
                    Full name <span className="text-terracotta-btn" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="res-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    className={`w-full min-h-[46px] px-4 rounded-xl border bg-warmwhite text-charcoal placeholder:text-charcoal/45 focus:border-pine ${
                      errors.name ? 'border-red-600' : 'border-sand'
                    }`}
                  />
                  {errors.name && (
                    <p id="err-name" className="text-xs text-red-700 font-medium mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-phone" className="block text-sm font-semibold text-charcoal mb-1.5">
                    Phone / WhatsApp <span className="text-terracotta-btn" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="res-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 98162 85000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                    className={`w-full min-h-[46px] px-4 rounded-xl border bg-warmwhite text-charcoal placeholder:text-charcoal/45 focus:border-pine ${
                      errors.phone ? 'border-red-600' : 'border-sand'
                    }`}
                  />
                  {errors.phone && (
                    <p id="err-phone" className="text-xs text-red-700 font-medium mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="res-date" className="block text-sm font-semibold text-charcoal mb-1.5">
                  Date <span className="text-terracotta-btn" aria-hidden="true">*</span>
                </label>
                <input
                  id="res-date"
                  name="date"
                  type="date"
                  required
                  min={minDate}
                  max={maxDate}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? 'err-date' : undefined}
                  className={`w-full min-h-[46px] px-4 rounded-xl border bg-warmwhite text-charcoal focus:border-pine ${
                    errors.date ? 'border-red-600' : 'border-sand'
                  }`}
                />
                {errors.date && (
                  <p id="err-date" className="text-xs text-red-700 font-medium mt-1">
                    {errors.date}
                  </p>
                )}
              </div>

              {mode === 'table' ? (
                <div id="panel-table" role="tabpanel" aria-labelledby="tab-table" className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="table-time" className="block text-sm font-semibold text-charcoal mb-1.5">
                        Time slot <span className="text-terracotta-btn" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="table-time"
                        name="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'err-table-time' : undefined}
                        className={`w-full min-h-[46px] px-4 rounded-xl border bg-warmwhite text-charcoal focus:border-pine ${
                          errors.time ? 'border-red-600' : 'border-sand'
                        }`}
                      >
                        {!firstAvailableSlot && (
                          <option value="">No slots left today — choose another date</option>
                        )}
                        {timeSlots.map((slot) => (
                          <option key={slot.value} value={slot.value} disabled={slot.disabled}>
                            {slot.label}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p id="err-table-time" className="text-xs text-red-700 font-medium mt-1">
                          {errors.time}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="table-guests" className="block text-sm font-semibold text-charcoal mb-1.5">
                        Guests (1–12) <span className="text-terracotta-btn" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="table-guests"
                        name="guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        aria-invalid={Boolean(errors.guests)}
                        aria-describedby="hint-guests"
                        className="w-full min-h-[46px] px-4 rounded-xl border border-sand bg-warmwhite text-charcoal focus:border-pine"
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={String(n)}>
                            {n} {n === 1 ? 'guest' : 'guests'}
                          </option>
                        ))}
                      </select>
                      <p id="hint-guests" className="text-xs text-charcoal/70 mt-1">
                        For more than 12, use{' '}
                        <button
                          type="button"
                          onClick={() => handleTabSwitch('event')}
                          className="underline text-pine font-semibold hover:text-terracotta-btn"
                        >
                          Event enquiry
                        </button>
                      </p>
                      {errors.guests && (
                        <p id="err-table-guests" className="text-xs text-red-700 font-medium mt-1">
                          {errors.guests}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="table-seating" className="block text-sm font-semibold text-charcoal mb-1.5">
                        Seating preference <span className="text-charcoal/50 font-normal">(optional)</span>
                      </label>
                      <select
                        id="table-seating"
                        name="seating"
                        value={seating}
                        onChange={(e) => setSeating(e.target.value)}
                        className="w-full min-h-[46px] px-4 rounded-xl border border-sand bg-warmwhite text-charcoal focus:border-pine"
                      >
                        <option value="Any">Any</option>
                        <option value="Restaurant">Restaurant</option>
                        <option value="Lounge/Bar">Lounge/Bar</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="table-occasion" className="block text-sm font-semibold text-charcoal mb-1.5">
                        Occasion <span className="text-charcoal/50 font-normal">(optional)</span>
                      </label>
                      <select
                        id="table-occasion"
                        name="occasion"
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full min-h-[46px] px-4 rounded-xl border border-sand bg-warmwhite text-charcoal focus:border-pine"
                      >
                        <option value="None">None</option>
                        <option value="Birthday">Birthday</option>
                        <option value="Anniversary">Anniversary</option>
                        <option value="Date night">Date night</option>
                        <option value="Business">Business</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="table-notes" className="block text-sm font-semibold text-charcoal">
                        Special requests <span className="text-charcoal/50 font-normal">(optional)</span>
                      </label>
                      <span className="text-xs text-charcoal/60">{tableNotes.length} / 200</span>
                    </div>
                    <textarea
                      id="table-notes"
                      name="tableNotes"
                      rows={2}
                      maxLength={200}
                      placeholder="High chair, dietary notes, window preference..."
                      value={tableNotes}
                      onChange={(e) => setTableNotes(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-sand bg-warmwhite text-charcoal placeholder:text-charcoal/45 focus:border-pine"
                    />
                  </div>
                </div>
              ) : (
                <div id="panel-event" role="tabpanel" aria-labelledby="tab-event" className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="event-type" className="block text-sm font-semibold text-charcoal mb-1.5">
                        Event type <span className="text-terracotta-btn" aria-hidden="true">*</span>
                      </label>
                      <select
                        ref={eventTypeRef}
                        id="event-type"
                        name="eventType"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        aria-invalid={Boolean(errors.eventType)}
                        className={`w-full min-h-[46px] px-4 rounded-xl border bg-warmwhite text-charcoal focus:border-pine ${
                          errors.eventType ? 'border-red-600' : 'border-sand'
                        }`}
                      >
                        {CONFIG.EVENT_TYPES.map((ev) => (
                          <option key={ev.name} value={ev.name}>
                            {ev.name}
                          </option>
                        ))}
                      </select>
                      {errors.eventType && (
                        <p id="err-event-type" className="text-xs text-red-700 font-medium mt-1">
                          {errors.eventType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="event-guests" className="block text-sm font-semibold text-charcoal mb-1.5">
                        Approx. guests <span className="text-terracotta-btn" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="event-guests"
                        name="eventGuests"
                        type="number"
                        min={1}
                        max={500}
                        inputMode="numeric"
                        placeholder="e.g. 25"
                        value={eventGuests}
                        onChange={(e) => setEventGuests(e.target.value)}
                        aria-invalid={Boolean(errors.eventGuests)}
                        aria-describedby={errors.eventGuests ? 'err-event-guests' : undefined}
                        className={`w-full min-h-[46px] px-4 rounded-xl border bg-warmwhite text-charcoal placeholder:text-charcoal/45 focus:border-pine ${
                          errors.eventGuests ? 'border-red-600' : 'border-sand'
                        }`}
                      />
                      {errors.eventGuests && (
                        <p id="err-event-guests" className="text-xs text-red-700 font-medium mt-1">
                          {errors.eventGuests}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="event-time" className="block text-sm font-semibold text-charcoal mb-1.5">
                      Preferred time <span className="text-charcoal/50 font-normal">(optional)</span>
                    </label>
                    <input
                      id="event-time"
                      name="eventTime"
                      type="text"
                      maxLength={60}
                      placeholder="e.g. Lunch around 1:00 PM or Evening 7:30 PM"
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      className="w-full min-h-[46px] px-4 rounded-xl border border-sand bg-warmwhite text-charcoal placeholder:text-charcoal/45 focus:border-pine"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="event-details" className="block text-sm font-semibold text-charcoal">
                        Details <span className="text-charcoal/50 font-normal">(optional)</span>
                      </label>
                      <span className="text-xs text-charcoal/60">{eventDetails.length} / 300</span>
                    </div>
                    <textarea
                      id="event-details"
                      name="eventDetails"
                      rows={3}
                      maxLength={300}
                      placeholder="Share menu preferences, seating layout, music, or decor ideas..."
                      value={eventDetails}
                      onChange={(e) => setEventDetails(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-sand bg-warmwhite text-charcoal placeholder:text-charcoal/45 focus:border-pine"
                    />
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-3.5 px-6 text-base inline-flex items-center justify-center gap-2.5"
                >
                  {isSubmitting && <span className="spinner" aria-hidden="true" />}
                  <span>
                    {isSubmitting
                      ? 'Sending request...'
                      : mode === 'table'
                      ? 'Request table booking'
                      : 'Send event enquiry'}
                  </span>
                </button>
                <p className="text-xs text-charcoal/65 text-center mt-3">
                  No advance payment required here. Our team will reach out to confirm availability.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
