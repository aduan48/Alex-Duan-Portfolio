import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import Lenis from '@studio-freight/lenis';
import { Flip } from 'gsap/Flip';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import FluidCanvas from './FluidCanvasBW';
import { GalleryNav } from './GalleryNav';
import { toList } from './galleryImages';
import { gridSize, cellPosition, createInfiniteCanvas } from './infiniteCanvas';
import '../styles/Gallery.css';

gsap.registerPlugin(Flip, CustomEase, ScrollToPlugin);

CustomEase.create(
  'hop',
  'M0,0 C0.028,0.528 0.129,0.74 0.27,0.852 0.415,0.967 0.499,1 1,1'
);

/**
 * Shared layout for every gallery project page (Gallery / Detailed / Info tabs).
 * slides, thumbs: import.meta.glob(..., { eager: true, import: 'default' }) results
 * order:          optional list of file names to set the photo order
 * theme:          'theme-dark' or 'theme-light' (see Gallery.css)
 * canvasColors:   optional colors for the FluidCanvas background
 */
// Phones get only the Detailed view: a plain scrolling column, no canvas, Lenis or WebGL
const isPhone = () => window.matchMedia('(max-width: 900px)').matches;

function GalleryLayout(props) {
  return isPhone() ? <PhoneGallery {...props} /> : <DesktopGallery {...props} />;
}

/**
 * phoneSlides: optional smaller copies (e.g. w=1080) used instead of slides on phones.
 */
function PhoneGallery({ title, slides, phoneSlides, thumbs, order, theme = 'theme-dark' }) {
  const slideList = toList(phoneSlides || slides, order);
  const thumbList = toList(thumbs, order);
  const listRef = useRef(null);
  const { state } = useLocation();

  useEffect(() => {
    document.body.classList.add('gallery-page', 'gallery-can-scroll', 'gallery-phone-page', theme);
    // Opened from a DesignPeek photo: jump to it
    const target = listRef.current.children[thumbList.indexOf(state?.photo)];
    target?.scrollIntoView({ block: 'center' });
    return () => document.body.classList.remove('gallery-page', 'gallery-can-scroll', 'gallery-phone-page', theme);
  }, [theme]); // eslint-disable-line react-hooks/exhaustive-deps -- runs once per page

  return (
    <div className="gallery-body gallery-phone">
      <nav>
        <div className="nav-item back-btn">
          <Link to="/projects"><p>← MORE PROJECTS</p></Link>
        </div>
        <div className="nav-item"><p className="active">{title}</p></div>
      </nav>
      <div className="phone-slides" ref={listRef}>
        {slideList.map((slide, index) => (
          // first two load right away, the rest as they scroll near
          <img src={slide} alt={`${title} ${index + 1}`} key={index} loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
        ))}
      </div>
    </div>
  );
}

function DesktopGallery({ title, paragraphs, slides, thumbs, order, theme = 'theme-dark', canvasColors }) {
  const slideList = toList(slides, order);
  const thumbList = toList(thumbs, order);
  const grid = gridSize(thumbList.length);
  const cellCount = grid.cols * grid.rows;
  const cellStyle = (i) => {
    const { x, y } = cellPosition(i, grid);
    return { '--x': `${x}px`, '--y': `${y}px` };
  };

  const navRef = useRef(null);
  const galleryRef = useRef(null);
  const imgPreviewsRef = useRef(null);
  const minimapRef = useRef(null);
  const layoutTextRef = useRef(null);
  const activeLayoutRef = useRef('layout-1-gallery');
  const { state } = useLocation(); // { photo: thumb url } when opened from the home page DesignPeek

  useEffect(() => {
    document.body.classList.add('gallery-page', theme);

    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const nav = navRef.current;
    const items = nav.querySelectorAll('.nav-item p');
    const gallery = galleryRef.current;
    const imgPreviews = imgPreviewsRef.current;
    const minimap = minimapRef.current;
    const layoutText = layoutTextRef.current;
    const reals = [...gallery.querySelectorAll('.img')];

    // Initial resets
    gsap.set([imgPreviews, minimap], { autoAlpha: 0 });
    gsap.set(layoutText, { autoAlpha: 0, y: 20 });

    // Apply the 'active' class on initial load
    items.forEach((item) => {
      item.classList.toggle('active', item.id === activeLayoutRef.current);
    });

    const canvas = createInfiniteCanvas(
      gallery,
      grid,
      {
        isActive: () => activeLayoutRef.current === 'layout-1-gallery',
        onSelect: (index) => {
          scrollTargetIndex = index;
          switchLayout('layout-2-gallery');
        },
      }
    );
    canvas.enter();
    canvas.start();

    // --- DETAILED TAB SCROLL ---
    let scrollTargetIndex = null; // photo to scroll to when Detailed opens from a Gallery click
    function enableLayout2Scroll() {
      document.body.classList.add('gallery-can-scroll');

      requestAnimationFrame(() => {
        lenis.scrollTo(0, { immediate: true });
        window.scrollTo(0, 0);
        lenis.start();
        handleScroll();
        if (scrollTargetIndex !== null) {
          const target = imgPreviews.children[scrollTargetIndex];
          scrollTargetIndex = null;
          lenis.resize(); // Lenis hasn't seen the taller page yet and would clamp the scroll to 0
          // Center the photo on screen, but never tuck it under the nav
          lenis.scrollTo(target, { offset: -Math.max(65, (window.innerHeight - target.offsetHeight) / 2), duration: 1.5 });
        }
      });
    }

    function disableLayout2Scroll() {
      lenis.scrollTo(0, { immediate: true });
      lenis.stop();
      window.scrollTo(0, 0);

      document.body.classList.remove('gallery-can-scroll');
    }

    // Start disabled (initial layout is 1)
    disableLayout2Scroll();

    function handleScroll() {
      if (activeLayoutRef.current !== 'layout-2-gallery') return;

      const previewImages = imgPreviews.querySelectorAll('img');
      if (!previewImages.length || !reals.length) return;

      const scrollY = lenis.scroll || window.scrollY || 0;

      const totalPreviewHeight = imgPreviews.scrollHeight - window.innerHeight;
      if (totalPreviewHeight <= 0) return;

      const scrollProgress = Math.max(0, Math.min(scrollY / totalPreviewHeight, 1));

      const singleThumbHeight = reals[0].offsetHeight;
      const singleThumbMargin = parseFloat(
        window.getComputedStyle(reals[0]).marginBottom || 0
      );
      const thumbStep = singleThumbHeight + singleThumbMargin;

      // Shift just far enough to bring the last thumb to the top
      const totalGalleryTravel = (reals.length - 1) * thumbStep;
      const galleryTranslateY = -scrollProgress * totalGalleryTravel;

      gsap.to(gallery, {
        y: Math.round(galleryTranslateY),
        ease: 'power2.out',
        duration: 0.2,
        snap: 'y', // whole pixels only, so thumbnails never sit on a half-pixel
      });
    }

    // --- LAYOUT SWITCHING ---
    function switchLayout(newLayout) {
      if (newLayout === activeLayoutRef.current) return;

      // Smooth scroll up before switching if coming from Layout 2
      if (
        activeLayoutRef.current === 'layout-2-gallery' &&
        (window.scrollY > 5 || lenis.scroll > 5)
      ) {
        lenis.scrollTo(0, {
          duration: 0.5,
          onComplete: () => switchLayoutHandler(newLayout),
        });
      } else {
        switchLayoutHandler(newLayout);
      }
    }

    function switchLayoutHandler(newLayout) {
      const oldLayout = activeLayoutRef.current;
      const isLayout1 = newLayout === 'layout-1-gallery';
      const isLayout2 = newLayout === 'layout-2-gallery';

      // Captures thumbs where they are on screen, including any canvas pan
      const state = Flip.getState(reals);
      if (oldLayout === 'layout-1-gallery') canvas.leave();

      gallery.classList.remove(oldLayout);
      gallery.classList.add(newLayout);

      if (isLayout1) {
        // Drop the Detailed tab's tall scroll height first, so the canvas (and Flip) measure the real screen
        disableLayout2Scroll();
        gsap.set(gallery, { clearProps: 'y' });
        canvas.enter();
      }

      const staggerValue = isLayout2 ? 0 : 0.025;

      Flip.from(state, {
        duration: 1.5,
        ease: 'hop',
        stagger: staggerValue,
        // Drop leftover transforms once the move ends, so images render crisp
        onComplete: () => {
          gsap.set(reals, { clearProps: 'transform' });
          if (isLayout1 && activeLayoutRef.current === newLayout) canvas.start();
        },
      });

      activeLayoutRef.current = newLayout;

      if (isLayout2) {
        enableLayout2Scroll();
        gsap.to([imgPreviews, minimap], { autoAlpha: 1, duration: 0.3, delay: 0.5 });
      } else {
        disableLayout2Scroll();
        gsap.to([imgPreviews, minimap], { autoAlpha: 0, duration: 0.3 });
        gsap.set(gallery, { clearProps: 'y' });
      }

      if (newLayout === 'layout-3-gallery') {
        gsap.to(layoutText, { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.5, ease: 'power3.out' });
      } else {
        gsap.to(layoutText, { autoAlpha: 0, y: 20, duration: 0.3, ease: 'power3.out' });
      }

      items.forEach((item) => {
        item.classList.toggle('active', item.id === newLayout);
      });
    }

    function handleNavClick(e) {
      const item = e.target.closest('p');
      if (!item || !item.id) return;
      switchLayout(item.id);
    }

    nav.addEventListener('click', handleNavClick);
    lenis.on('scroll', handleScroll);

    // Opened from a DesignPeek photo: once the page curtain has lifted, open Detailed on that photo
    const startIndex = thumbList.indexOf(state?.photo);
    const openPhoto = startIndex >= 0 && gsap.delayedCall(1, () => {
      scrollTargetIndex = startIndex;
      switchLayout('layout-2-gallery');
    });

    return () => {
      document.body.classList.remove('gallery-page', theme, 'gallery-can-scroll');

      cancelAnimationFrame(rafId);
      lenis.destroy();

      nav.removeEventListener('click', handleNavClick);
      canvas.destroy();
      if (openPhoto) openPhoto.kill();
    };
  }, [theme]); // eslint-disable-line react-hooks/exhaustive-deps -- grid is fixed per screen size

  return (
    <div className="gallery-body">
      <GalleryNav navRef={navRef} />

      <div className="layout-3-text" ref={layoutTextRef}>
        <h1>{title}</h1>
        {paragraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </div>

      <div className="gallery-container">
        <div
          className="gallery layout-1-gallery"
          ref={galleryRef}
          style={{ '--thumb-w': `${grid.thumbW}px`, '--thumb-h': `${grid.thumbH}px` }}
        >
          {thumbList.map((thumb, index) => (
            <div className="img" key={index} data-index={index} style={cellStyle(index)}>
              <img src={thumb} alt="" decoding="async" draggable={false} />
            </div>
          ))}
          {Array.from({ length: cellCount - thumbList.length }, (_, k) => k + thumbList.length).map((i) => (
            <div className="img-clone" key={i} data-index={i % thumbList.length} style={cellStyle(i)} aria-hidden="true">
              <img src={thumbList[i % thumbList.length]} alt="" decoding="async" draggable={false} />
            </div>
          ))}
        </div>
      </div>

      <div className="minimap" ref={minimapRef}></div>

      <div className="img-previews" ref={imgPreviewsRef}>
        {slideList.map((slide, index) => (
          <img src={slide} alt="" key={index} />
        ))}
      </div>

      <FluidCanvas colors={canvasColors} />
    </div>
  );
}

export default GalleryLayout;
