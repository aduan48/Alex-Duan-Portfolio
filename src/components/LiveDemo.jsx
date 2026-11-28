// "Try it live" slide for the website case studies: loads the real site in a frame,
// only when someone asks for it (some of these sites are heavy, e.g. MORROW's 3D city).
import { useState } from 'react';
import '../styles/LiveDemo.css';

/**
 * url:    the live site
 * blurb:  one line on what to try
 * accent: button color (the site's brand color)
 */
export default function LiveDemo({ url, blurb, accent = '#1688ff' }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (open) {
    return (
      <div className='live-demo-stage'>
        {!loaded && <p className='live-demo-loading'>Loading the live site…</p>}
        <iframe
          className={`live-demo-frame ${loaded ? 'is-loaded' : ''}`}
          src={url}
          title='Live site'
          allow='fullscreen'
          onLoad={() => setLoaded(true)}
        />
      </div>
    );
  }

  return (
    <div className='live-demo-launch' style={{ '--live-accent': accent }}>
      <h1>Try it live</h1>
      <p>{blurb}</p>
      <button type='button' className='live-demo-button' onClick={() => setOpen(true)}>
        Launch live site →
      </button>
      <p className='live-demo-note'>
        It runs right inside this slide. Use MORE PROJECTS at the top to leave, or open it in a new tab with LIVE SITE.
      </p>
    </div>
  );
}
