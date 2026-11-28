// 3D stacked slide deck used by the website case studies (same behavior as the Club Hockey page):
// scroll or swipe to send the front slide away and bring the next one forward.
// Styles come from ClubHockey.css (.club-hockey-body, .Slides, nav, tracker, footer).
import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';
import FluidCanvas from './FluidCanvasBW';
import '../styles/ClubHockey.css';

const DECK_SIZE = 9;      // slides kept in the stack at once
const WHEEL_THRESHOLD = 100;
const TOUCH_THRESHOLD = 50;

/**
 * slides:      [{ id, content }] in order
 * liveUrl:     link for the LIVE SITE button
 * footerTitle: project name in the bottom-right corner
 * className:   extra class on the page wrapper, for page-specific styles
 */
export default function SlideDeck({ slides, liveUrl, footerTitle, className = '' }) {
  const [visibleDeck, setVisibleDeck] = useState(() =>
    Array.from({ length: Math.min(DECK_SIZE, slides.length) }, (_, i) => ({ keyId: i, slideIndex: i }))
  );

  const containerRef = useRef(null);
  const keyCounter = useRef(DECK_SIZE);
  const actionRef = useRef(null); // which way the last scroll went
  const isSliderAnimating = useRef(false);
  const wheelAccumulator = useRef(0);
  const isWheelActive = useRef(false);
  const touchStartY = useRef(0);
  const touchStartX = useRef(0);
  const isTouchActive = useRef(false);

  // Initial stack placement
  useEffect(() => {
    const cards = containerRef.current.querySelectorAll('.Slides');
    cards.forEach((card, i) => {
      gsap.set(card, { y: (-4 * i) + '%', z: -80 * i, opacity: 1 });
    });
  }, []);

  // Animate the stack after each slide change
  useLayoutEffect(() => {
    if (!actionRef.current) return;
    const cards = containerRef.current.querySelectorAll('.Slides');
    const { type } = actionRef.current;

    if (type === 'down') {
      const newCard = cards[cards.length - 1];
      if (newCard) gsap.set(newCard, { y: '-16%', z: -320, opacity: 0 });

      cards.forEach((card, i) => {
        const target = i - 1;
        gsap.to(card, {
          y: target < 0 ? '-100%' : (-4 * target) + '%',
          z: target < 0 ? 100 : -80 * target,
          opacity: target < 0 ? 0 : 1,
          duration: 1,
          ease: 'power3.inOut',
          onComplete: () => {
            if (i === 0) {
              actionRef.current = null;
              setVisibleDeck((prev) => prev.slice(1));
              isSliderAnimating.current = false;
            }
          },
        });
      });
    }

    if (type === 'up') {
      const newCard = cards[0];
      if (newCard) gsap.set(newCard, { y: '100%', z: 100, opacity: 0 });

      cards.forEach((card, i) => {
        gsap.to(card, {
          y: (-4 * i) + '%',
          z: -80 * i,
          opacity: i > 3 ? 0 : 1,
          duration: 1,
          ease: 'power3.inOut',
          onComplete: () => {
            if (i === cards.length - 1) {
              actionRef.current = null;
              setVisibleDeck((prev) => prev.slice(0, -1));
              isSliderAnimating.current = false;
            }
          },
        });
      });
    }
  }, [visibleDeck]);

  // Wheel and touch input
  useEffect(() => {
    const handleSlideChange = (direction) => {
      if (isSliderAnimating.current) return;
      isSliderAnimating.current = true;
      const newKeyId = keyCounter.current++;

      if (direction === 'down') {
        const next = (visibleDeck[visibleDeck.length - 1].slideIndex + 1) % slides.length;
        actionRef.current = { type: 'down' };
        setVisibleDeck((prev) => [...prev, { keyId: newKeyId, slideIndex: next }]);
      } else {
        const prev = (visibleDeck[0].slideIndex - 1 + slides.length) % slides.length;
        actionRef.current = { type: 'up' };
        setVisibleDeck((p) => [{ keyId: newKeyId, slideIndex: prev }, ...p]);
      }
    };

    const handleWheel = (e) => {
      e.preventDefault();
      if (isSliderAnimating.current || isWheelActive.current) return;
      wheelAccumulator.current += Math.abs(e.deltaY);
      if (wheelAccumulator.current >= WHEEL_THRESHOLD) {
        isWheelActive.current = true;
        wheelAccumulator.current = 0;
        handleSlideChange(e.deltaY > 0 ? 'down' : 'up');
        setTimeout(() => { isWheelActive.current = false; }, 1200);
      }
    };

    const handleTouchStart = (e) => {
      if (isSliderAnimating.current || isTouchActive.current) return;
      touchStartY.current = e.touches[0].clientY;
      touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
      if (isSliderAnimating.current || isTouchActive.current) return;
      const deltaY = touchStartY.current - e.changedTouches[0].clientY;
      const deltaX = Math.abs(touchStartX.current - e.changedTouches[0].clientX);
      if (Math.abs(deltaY) > deltaX && Math.abs(deltaY) > TOUCH_THRESHOLD) {
        isTouchActive.current = true;
        handleSlideChange(deltaY > 0 ? 'down' : 'up');
        setTimeout(() => { isTouchActive.current = false; }, 1200);
      }
    };

    const wrapper = containerRef.current;
    wrapper.addEventListener('wheel', handleWheel, { passive: false });
    wrapper.addEventListener('touchstart', handleTouchStart, { passive: true });
    wrapper.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      wrapper.removeEventListener('wheel', handleWheel);
      wrapper.removeEventListener('touchstart', handleTouchStart);
      wrapper.removeEventListener('touchend', handleTouchEnd);
    };
  }, [visibleDeck, slides.length]);

  const activeIndex = visibleDeck[0]?.slideIndex ?? 0;

  return (
    <div className={`club-hockey-body ${className}`} ref={containerRef}>
      <nav className='nav-container'>
        <div className='nav-item'>
          <Link to='/projects'>MORE PROJECTS</Link>
        </div>

        <div className='story-tracker'>
          {slides.map((_, index) => {
            let barClass = 'tracker-bar';
            if (index < activeIndex) barClass += ' completed';
            if (index === activeIndex) barClass += ' active';
            return <div key={index} className={barClass} />;
          })}
        </div>

        <div className='nav-item'>
          <a href={liveUrl} target='_blank' rel='noopener noreferrer'>LIVE SITE</a>
        </div>
      </nav>

      <div className='slider-track'>
        {visibleDeck.map((item) => {
          const slide = slides[item.slideIndex];
          if (!slide) return null;
          return (
            <div className='Slides' id={slide.id} key={item.keyId}>
              {slide.content}
            </div>
          );
        })}
      </div>

      <div className='page-footer'>
        <p>ALEX DUAN 2026</p>
        <p>{footerTitle}</p>
      </div>

      <FluidCanvas className='gradient-canvas' />
    </div>
  );
}
