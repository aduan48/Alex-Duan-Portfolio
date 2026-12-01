import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Footer from '../components/Footer';
import { useLocation } from 'react-router-dom'; // FIX: Imported useLocation hook
import transition from '../transitionGallery'
import '../styles/About.css';
import resume from '../assets/Alexander Duan Resume.pdf';
import headshot from '../assets/headshot.jpg';

function About() {

  return (
    <>
    <div className='About'>

         <div className='about-content'>
            <div className='about-text'>
                <div className='about-header'>
                  <h1>ABOUT ME</h1>
                  <img src={headshot} alt='Headshot of Alex Duan' className='headshot' />
                </div>
               <div className='info'>
                  <span className='headshot-spacer' aria-hidden='true' />
                  <p>
                    I’m Alex Duan, a Math and Computer Science student at Colby College and a software developer who designs. I care as much about how a product looks and feels as about how it’s built, and I like owning both halves: the interface people touch and the systems behind it.
                  </p>
                  <p>
                    That started with co-founding the <strong>East Coast Dragons</strong>, a hockey tournament business. Our sign-ups ran through a Google Form that couldn’t collect payment, so I built a registration platform from scratch: a React front end, a Google Sheets backend with automated confirmation emails, and PayPal payments built into the same flow. I also designed the brand and marketing that grew the community to 200+ athletes. Doing both taught me what users actually need: software that saves them time, inside an interface they trust.
                  </p>
                  <p>
                    Since then I’ve built the website for <strong>Colby Club Hockey</strong>, with serverless forms, rosters and schedules generated from JSON data, and interactive 3D elements, and designed game-day graphics and a visual identity for <strong>Colby Men’s Soccer</strong> and freelance clients.
                  </p>
                  <p>
                    Design makes me a better engineer. I start from the person using what I build, I sweat the details of layout and interaction, and I can take a feature from first sketch to shipped code. I’m looking for software engineering roles where I can build products end to end.
                  </p>
                  <p>
                    Outside of work, you’ll find me on the ice playing hockey, doing improv, or carving blocks for printmaking. Hockey keeps me competitive, improv keeps me quick on my feet, and printmaking reminds me that good design comes from patience and process.
                  </p>
                </div>   
            </div>
          <div className='contact-content'>
            <h1>CONTACT INFO</h1> 
            <div className='info contact-grid'>
              
              {/* EMAIL ITEM */}
              <div className='contact-item'>
                <span className='contact-label'>EMAIL</span>
                <a href="mailto:ajduan29@colby.edu" className='contact-link'>
                  ajduan29@colby.edu
                </a>
              </div>

              {/* PHONE ITEM */}
              <div className='contact-item'>
                <span className='contact-label'>PHONE</span>
                <a href="tel:+17745035101" className='contact-link'>
                  +1 (774) 503-5101
                </a>
              </div>

              {/* RESUME ITEM */}
              <div className='contact-item'>
                <span className='contact-label'>RESUME</span>
                <a href={resume} target="_blank" rel="noopener noreferrer" className='contact-link'>
                  View résumé (PDF) →
                </a>
              </div>

            </div> {/* <-- Added: Closes .contact-grid */}
          </div> {/* <-- Added: Closes .contact-content */}
        </div> {/* <-- Added: Closes .about-content */}
      
    </div>
    <Footer />
    </>
  )
}

export default transition(About)
