import { Link } from 'react-router-dom';
import transition from '../transitionGallery';
import Ribbons from '../components/Ribbons';
import '../styles/About.css';
// Same top bar as the Graphic Design and Coding pages
import '../styles/Design.css';
import headshot from '../assets/headshot.jpg';

const CONTACT = [
  { label: 'Email', text: 'ajduan29@colby.edu', href: 'mailto:ajduan29@colby.edu' },
  { label: 'LinkedIn', text: 'alex-duan \u2197\uFE0E', href: 'https://www.linkedin.com/in/alex-duan-244777307/', external: true },
  { label: 'GitHub', text: 'aduan48 \u2197\uFE0E', href: 'https://github.com/aduan48', external: true },
];

// About: one screen, no scrolling. Left: the hero's ribbons flowing behind the photo and contact
// details. Right: a lead line and a short bio
function About() {
  return (
    <div className='About'>
      <header className='design-bar'>
        <h1>About</h1>
      </header>

      <div className='about-grid'>
        <aside className='about-side'>
          <Ribbons className='about-ribbons' spread={0.62} />
          <img src={headshot} alt='Headshot of Alex Duan' className='about-photo' />
          <dl className='about-contact'>
            {CONTACT.map((c) => (
              <div key={c.label}>
                <dt>{c.label}</dt>
                <dd>
                  <a href={c.href} {...(c.external && { target: '_blank', rel: 'noopener noreferrer' })}>{c.text}</a>
                </dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className='about-main'>
          <p className='about-lead'>
            I’m Alex Duan, a Math and Computer Science student at Colby College and a front-end
            engineer who <em>designs</em>.
          </p>
          <p>
            I like owning both halves of a product: the interface people touch and the systems behind it.
          </p>
          <p>
            Most recently I built the 3D city for <Link to='/coding/morrow'>MORROW</Link>, an accessibility tool that won a prize
            at WHACK 2026, and designed and built <Link to='/coding/studio-colby'>The Studio at Colby</Link>’s brand and booking platform.
            Before that I co-founded the <Link to='/coding/dragons'>East Coast Dragons</Link> and built its registration platform
            and brand, built the <Link to='/coding/club-hockey'>Colby Club Hockey</Link> website, and designed for{' '}
            <Link to='/design/colby'>Colby Men’s Soccer</Link> and freelance clients.
          </p>
          <p>
            Looking for front-end and software engineering roles. Off the clock: hockey, improv and printmaking.
          </p>
        </div>
      </div>
    </div>
  );
}

export default transition(About);
