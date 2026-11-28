import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Wait until the page-transition curtain has covered the old page (COVER_SECONDS in
// components/PageCurtain.jsx) so the jump to the top isn't visible
const COVER_MS = 700;

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // 1. Define the pages where you DO NOT want to jump to the top
    const ignoredPaths = ['/contact', '/projects/ephemeral', '/projects/colby', '/projects/club-hockey', '/projects/dragons', '/projects/morrow'];

    // 2. Only scroll to the top if the current page is NOT in that list
    if (!ignoredPaths.includes(pathname)) {
      const timer = setTimeout(() => window.scrollTo(0, 0), COVER_MS);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  return null;
}

export default ScrollToTop;