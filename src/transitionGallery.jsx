// transitionGallery.jsx
// Page transition used by every page: a flowing gradient curtain (components/PageCurtain.jsx)
// covers the page you're leaving, then lifts away to reveal the next one.
import { motion } from 'framer-motion';
import PageCurtain from './components/PageCurtain';

const transitionGallery = (OgComponent) => {
  return (props) => (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 1 }} // the curtain hides the old page, no fade needed
        transition={{ duration: 0.5 }}
      >
        <OgComponent {...props} />
      </motion.div>

      <PageCurtain />
    </>
  );
};

export default transitionGallery;
