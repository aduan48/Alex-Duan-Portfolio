import SlideDeck from '../components/SlideDeck';
import landing from '../dragons_website/homepage_demo.mp4';
import register from '../dragons_website/register_demo.png'
import schedule from '../dragons_website/schedule_demo.mp4'
import '../styles/Dragons.css';
import identity from '../dragons_website/dragons_identity.png'
import jersey from '../dragons_website/dragons_jersey.png'
import inGame from '../dragons_website/jersey_in_game.jpg'
import flowchart from '../dragons_website/flowchart.png'
import mobile from '../dragons_website/mobile_demo.mp4';
import transition from '../transitionGallery'
import LiveDemo from '../components/LiveDemo';


function Dragons() {
  // Define your custom slide structures inside an array
  const slideData = [
    { 
      id: 'slide-0', 
      content: (
        <div className="slide-inner-content">
          <h1>Overview</h1> 
          <p><strong>STACK:  </strong>React | JavaScript | HTML5/CSS3 | Netlify | Git | PayPal SDK | Google Sheets API</p>
                <p><strong>PROBLEM: </strong>Registration ran through Google Forms with no built-in payment, so players signed up but rarely followed through on paying.</p>
          <p><strong>SOLUTION: </strong>A custom React form now handles registration, payment via PayPal, and confirmation emails in one flow.</p>

          <p>This is a full-stack web application for the East Coast Dragons. 
            It utlizies modern React patterns and CSS styles for a sleek on-brand front end that matches the brand's identity
            It also implments a registration form that integrates PayPal SDK for the payment pipeline 
            and a Google Sheets API back end to store user data.
          </p>


          <div className='slide-footer'>
             <p> <strong>SCROLL UP FOR NEXT SLIDE</strong></p>
          </div>

        </div>
      ),
    },
    { 
      id: 'slide-1', 
      content: (
        <div className="slide-inner-content">
          <h1 >Brand Identity</h1> 
          <img src = {identity} alt = '' />
          <p>The Dragons brand identity balances grassroots athletic grit with a mission-driven call for inclusivity, representation, and community. 
            The brand utilizes a high-contrast, bold color palette consisting of crisp white, a deep crimson red, and a sharp black. 
            This aggressive color scheme is paired with a retro script logotype featuring a sweeping tail underscore, which mimics the nostalgic aesthetic of classic athletic franchises while remaining unmistakably bold.
          </p>
          <p>
            This defiant visual language perfectly reinforces the brand's core purpose: a movement born in 2023 to reject conformity and build a completely unique lane in summer hockey. 
            Rather than defining itself by standard athletic metrics like wins and losses, the Dragons identity is deeply rooted in family and culture. 
            It positions itself not just as a rotating roster of tournament players, but as an ever-expanding, lifelong collective governed by a singular, unyielding ethos: <strong>"Once a Dragon, always a Dragon." </strong> 
          </p>
        </div>
      )
    },
    {
      id: 'slide-2',
      content: (
        <div className="slide-inner-content">
          <h1>Inspiration</h1>
          <div className='inspiration-block'>
            <img className = "img-side" src = {jersey} alt = '' />
            <div className='text-side'>
            <img src = {inGame} alt = '' />
            <p>
                I designed a black color way jersey. 
                It features the red and white Dragons logo with bold font and simple white and red stripes.
                I wanted to build upon this dark color way for the brand and implement it in our website. 
            </p>
            </div>

          </div>
        </div>
      ),
    },
    {
      id: 'slide-3',
      content: (
        <div className="slide-inner-content">
          <h1>Landing Page</h1>
          <p>The landing page opens on full-screen Dragons game footage, playing as a muted, looping background behind the retro "Welcome · Dragons" script logotype. Since registration is the reason most people visit, the hero has a single call to action, a bold red Register button, with a scroll cue beneath it. The deep crimson navigation bar (Home, Register, Schedule, About, Contact) carries the brand color across every page.</p>
          <div className='slide-footer'>
          <p> <strong>SCROLL NEXT FOR DEMO VIDEO</strong></p>
          </div>
        </div>
      ),
    },
    { 
      id: 'slide-4',  
      content: (
        <div className="slide-inner-content">
          <video autoPlay loop muted playsInline className="background-video">
            <source src={landing} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      ),
    },
    {
      id: 'slide-5',
      content: (
        <div className="slide-inner-content">
          <h1>Register</h1>
          <p>This tournament registration system connects a custom React frontend with a secure serverless backend to create a smooth, automated user experience. Players move through a multi-step registration wizard that saves progress locally then triggers a backend workflow that securely handles PayPal payments and saves the info on a Google Sheet and sends a confirmation email. Serverless functions act as a protected API layer, keeping Google Sheets endpoints, transaction logic, and automation details hidden from the client. The system dynamically manages pricing, logs registrations, and sends confirmation emails automatically, all without manual maintenance or separate server hosting costs.
          </p>
          <img src = {flowchart} alt = ''/>
          <div className='slide-footer'>
            <p> <strong>SCROLL NEXT FOR DEMO IMAGE</strong></p>
          </div>
        </div>
      ),
    },
    { 
      id: 'slide-6',  
      content: (
        <div className="slide-inner-content">
          <img src = {register} alt = '' />
        </div>
      ),
    },
    {
      id: 'slide-7',
      content: (
        <div className="slide-inner-content">
          <h1>Schedule</h1>
          <p> This schedule system connects a React frontend with Netlify serverless functions to dynamically display tournament schedules and lineup information. The React component uses state to track the selected age group, defaulting to U18, and automatically fetches the correct schedule whenever the dropdown changes between the age groups. A separate backend request loads the full summer tournament lineup once when the page first opens. Instead of storing all schedule logic directly in the frontend, the app calls a Netlify function, which reads the selected group from the request URL and returns the correct JSON file for that team. The frontend then maps over the returned data and renders it into clean table rows for game dates, times, rinks, opponents, tournament names, and states. This creates a simple, maintainable schedule page where team-specific data can be updated through JSON files while the user gets an interactive dropdown-based experience.
            
          </p>
          <div className='slide-footer'>
          <p > <strong>SCROLL NEXT FOR DEMO VIDEO</strong></p>
          </div>
        </div>
      ),
    },
    { 
      id: 'slide-8',  
      content: (
        <div className="slide-inner-content">
          <video autoPlay loop muted playsInline className="background-video">
            <source src={schedule} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      ),
    },
    {
      id: 'slide-9',
      content: (
        <div className="slide-inner-content">
          <div className='mobile-content'>
            <div className='mobile-mov'>
              <video autoPlay loop muted playsInline className="background-video">
                <source src={mobile} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className='mobile-text'>
              <h1>Mobile UI/UX</h1>
              <p>Recognizing that the vast majority of our user traffic originated from mobile devices, prioritizing a flawless responsive UX became a core focus of our design and development cycle. I engineered a highly adaptive interface that leverages fluid CSS layouts, media queries, and dynamic resizing to guarantee the structural view plane remains intact across varying screen sizes. To prevent complex spatial content—such as multi-column splits—from breaking, I implemented precision flexbox scaling, assigning dedicated percentage boundaries to preserve visual hierarchy. Furthermore, I overhauled the global navigation wrapper with responsive breakpoint listeners, cleanly compressing standard desktop navigational items into an interactive, animated hamburger menu on smaller screens to maximize layout real estate and retain intuitive usability.</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'slide-live',
      content: (
        <div className="slide-inner-content live-demo-slide">
          <LiveDemo
            url="https://eastcoastdragons.com/"
            accent="#b3121f"
            blurb="Browse the site, check the schedule, and see the brand carried across every page."
          />
        </div>
      ),
    },
  ];

  return <SlideDeck slides={slideData} liveUrl='https://eastcoastdragons.com/home' footerTitle='EAST COAST DRAGONS WEBSITE' rootClass='dragons-body' />;
}

export default transition(Dragons);