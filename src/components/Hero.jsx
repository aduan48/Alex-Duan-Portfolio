// Home hero: the flowing ribbons (components/Ribbons.jsx) open from a point at the top, then
// swing right as a black panel slides in with the name and photo. Styles in styles/Hero.css.
import { useRef } from 'react';
import Ribbons from './Ribbons';
// the build makes a 440px copy for the hero (vite-imagetools)
import heroPhoto from '../assets/headshot.jpg?w=440';
import '../styles/Hero.css';

export default function Hero() {
  const heroRef = useRef(null);

  return (
    <section className='hero' ref={heroRef}>
      <Ribbons className='hero-canvas' split onOpen={() => heroRef.current?.classList.add('is-split')} />

      <div className='hero-panel'>
        <h1>Alexander<br />Duan</h1>
        <img className='hero-photo' src={heroPhoto} alt='Portrait of Alex Duan' />
      </div>

      <p className='hero-tagline'>Front-End Engineering<br />Web Development<br />Graphic Design</p>
    </section>
  );
}
