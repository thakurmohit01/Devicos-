import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StorySection from './components/StorySection';
import RestaurantSection from './components/RestaurantSection';
import MenuSection from './components/MenuSection';
import BarSection from './components/BarSection';
import EventsSection from './components/EventsSection';
import ReservationSection from './components/ReservationSection';
import ReviewsSection from './components/ReviewsSection';
import VisitSection from './components/VisitSection';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import { MountainDivider } from './components/MountainDivider';

export default function App() {
  const [lightbox, setLightbox] = useState({ images: null, index: 0 });
  const [reservationMode, setReservationMode] = useState('table');
  const [preselectedEvent, setPreselectedEvent] = useState('');
  const [preselectedSeating, setPreselectedSeating] = useState('');

  // Subtle fade-in on scroll respecting prefers-reduced-motion
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenLightbox = useCallback((images, index) => {
    setLightbox({ images, index });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightbox({ images: null, index: 0 });
  }, []);

  const handleStepLightbox = useCallback((delta) => {
    setLightbox((prev) => {
      if (!prev.images?.length) return prev;
      const nextIdx = (prev.index + delta + prev.images.length) % prev.images.length;
      return { ...prev, index: nextIdx };
    });
  }, []);

  const handleSelectEvent = useCallback((eventName) => {
    setReservationMode('event');
    setPreselectedEvent(eventName);
    document.getElementById('reservations')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleReserveLounge = useCallback(() => {
    setReservationMode('table');
    setPreselectedSeating('Lounge/Bar');
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-pine focus:text-warmwhite focus:px-4 focus:py-2 focus:rounded-full"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <StorySection />
        <MountainDivider variant="toSand" />
        <RestaurantSection onOpenLightbox={handleOpenLightbox} />
        <MenuSection />
        <MountainDivider variant="toPine" />
        <BarSection onOpenLightbox={handleOpenLightbox} onReserveLounge={handleReserveLounge} />
        <MountainDivider variant="fromPine" />
        <EventsSection onSelectEvent={handleSelectEvent} onOpenLightbox={handleOpenLightbox} />
        <ReservationSection
          mode={reservationMode}
          onModeChange={setReservationMode}
          preselectedEvent={preselectedEvent}
          preselectedSeating={preselectedSeating}
        />
        <ReviewsSection />
        <MountainDivider variant="softSand" />
        <VisitSection />
      </main>

      <Footer />

      <Lightbox
        images={lightbox.images}
        index={lightbox.index}
        onClose={handleCloseLightbox}
        onStep={handleStepLightbox}
      />
    </>
  );
}
