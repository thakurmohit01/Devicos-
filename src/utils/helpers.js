import { CONFIG } from '../data/config';

export function formatTime12h(hhmm) {
  const [hStr, mStr] = hhmm.split(':');
  let h = parseInt(hStr, 10);
  const period = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${mStr} ${period}`;
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatLocalISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(isoStr) {
  if (!isoStr) return '';
  const [y, m, d] = isoStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function cleanIndianPhone(raw) {
  const stripped = raw.replace(/[\s\-().]/g, '');
  if (/^\+91[6-9]\d{9}$/.test(stripped)) return stripped;
  if (/^91[6-9]\d{9}$/.test(stripped)) return `+${stripped}`;
  if (/^0[6-9]\d{9}$/.test(stripped)) return `+91${stripped.slice(1)}`;
  if (/^[6-9]\d{9}$/.test(stripped)) return `+91${stripped}`;
  return null;
}

export function buildBookingWhatsAppMessage(payload) {
  const lines = [
    `Hello ${CONFIG.SHORT_NAME},`,
    `I'd like to confirm my *${payload.type}*:`,
    `• Name: ${payload.name}`,
    `• Phone: ${payload.phone}`,
    `• Date: ${formatReadableDate(payload.date)}`,
    payload.time ? `• Time: ${payload.time}` : null,
    `• Guests: ${payload.guests}`,
    payload.occasion
      ? `• ${payload.type === 'Event enquiry' ? 'Event' : 'Occasion'}: ${payload.occasion}`
      : null,
    payload.notes ? `• Notes: ${payload.notes}` : null,
  ].filter(Boolean);
  return lines.join('\n');
}

export function generateTimeSlots(selectedIsoDate) {
  const [openH, openM] = CONFIG.OPEN_TIME.split(':').map(Number);
  const [lastH, lastM] = CONFIG.LAST_SEATING.split(':').map(Number);
  const startMins = openH * 60 + openM;
  const endMins = lastH * 60 + lastM;

  const now = new Date();
  const todayIso = formatLocalISODate(now);
  const isToday = selectedIsoDate === todayIso;
  const nowMins = now.getHours() * 60 + now.getMinutes();

  const slots = [];
  for (let m = startMins; m <= endMins; m += 30) {
    const hh = String(Math.floor(m / 60)).padStart(2, '0');
    const mm = String(m % 60).padStart(2, '0');
    const value = `${hh}:${mm}`;
    const label = formatTime12h(value);
    const disabled = isToday && m <= nowMins;
    slots.push({
      value,
      label: disabled ? `${label} (passed)` : label,
      disabled,
    });
  }
  return slots;
}
