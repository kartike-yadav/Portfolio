import Image from 'next/image';
import Effects, { ContactForm } from './Effects';

const Split = ({ t }) => (
  <span aria-label={t}>{[...t].map((c, i) => <span key={i} className="ch" aria-hidden="true">{c}</span>)}</span>
);

// EDIT: replace each href with the direct repository URL and each description with real project details
const projects = [
  ['01 / PYTHON', 'Simple-Heart', 'Public Python repository on GitHub. Description coming soon.'],
  ['02 / REPOSITORY', 'Lily-Flower', 'Public GitHub repository. Description coming soon.'],
  ['03 / PYTHON', 'Expense-Budget-Analyzer', 'Public Python repository exploring expense and budget analysis.'],
  ['04 / PROFILE', 'kartike-yadav', 'The public repository that accompanies my GitHub profile.'],
];
const areas = [
  ['PYTHON DEVELOPMENT', 'Exploring Python for software development, automation, data handling and creative coding.'],
  ['ARTIFICIAL INTELLIGENCE', 'Learning how intelligent systems can be built to solve practical problems.'],
  ['DATA SCIENCE', 'Turning information into meaningful insight through programming and analytical thinking.'],
  ['WEB DEVELOPMENT', 'Understanding the concepts behind building interactive websites and digital experiences.'],
];

export default function Home() {
  return (
    <>
      <Effects />
      <div className="loader" aria-hidden="true"><span>KY</span><i></i></div>
      <a className="skip" href="#home">Skip to content</a>
      <header className="nav" id="nav">
        <a className="nav__logo" href="#home">KARTIKE YADAV</a>
        <button className="nav__toggle" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span></span><span></span></button>
        <nav id="menu" className="nav__links" aria-label="Primary">
          <a href="#home">HOME</a><a href="#about">ABOUT</a><a href="#work">WORK</a><a href="#lab">EXPERIMENTS</a><a href="#contact">CONTACT</a>
        </nav>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero__copy">
            <p className="label">COMPUTER SCIENCE / CREATIVE TECHNOLOGY</p>
            <h1><Split t="KARTIKE" /><Split t="YADAV" /></h1>
            <p className="hero__tag">Exploring Technology. Building Ideas. Creating Possibilities.</p>
            <p className="hero__intro">I’m Kartike Yadav, a Computer Science and Engineering student interested in Python, Artificial Intelligence, Data Science and Software Development.</p>
            <div className="cta"><a className="btn" data-magnet href="#work">EXPLORE MY WORK</a><a className="btn btn--ghost" data-magnet href="#contact">LET’S CONNECT</a></div>
          </div>
          <div className="hero__visual">
            <span className="hdisc" aria-hidden="true"></span>
            <div className="hero__fig">
              <div className="aura" aria-hidden="true"></div>
              <Image className="hero__img" src="/images/hero-main.webp" width={659} height={1028} priority quality={90} alt="Kartike Yadav looking up, mountains behind him" />
              <Image className="hero__img hero__img--color" src="/images/hero-main.webp" width={659} height={1028} loading="eager" quality={90} alt="" aria-hidden="true" />
            </div>
            <div className="orb" aria-hidden="true"><i className="orb__ring"></i></div>
            <p className="label hint" aria-hidden="true">MOVE YOUR CURSOR — COLOUR REVEAL</p>
          </div>
          <p className="scroll label">SCROLL TO EXPLORE ↓</p>
        </section>

        <section className="sec about" id="about">
          <div className="astage" data-reveal>
            <span className="disc" aria-hidden="true"></span>
            <Image className="cutimg" src="/images/about-cut.webp" width={779} height={1256} quality={85} alt="Portrait of Kartike Yadav in a white shirt" />
            <Image className="cutimg cutimg--color" src="/images/about-cut.webp" width={779} height={1256} quality={85} alt="" aria-hidden="true" />
            <p className="label hint" aria-hidden="true">MOVE YOUR CURSOR — COLOUR REVEAL</p>
          </div>
          <div>
            <p className="label" data-reveal>01 — ABOUT</p>
            <h2 data-reveal>BEYOND THE CODE.</h2>
            <p data-reveal>I am Kartike Yadav, a Computer Science and Engineering student at Bennett University.</p>
            <p data-reveal>I enjoy exploring technology, experimenting with programming and understanding how ideas can be transformed into practical digital experiences.</p>
            <p data-reveal>I believe in learning through experimentation and building. Every project and technical exploration gives me an opportunity to understand something new and improve my skills.</p>
            <dl className="spec" data-reveal><dt>NAME</dt><dd>KARTIKE YADAV</dd><dt>EDUCATION</dt><dd>B.TECH — COMPUTER SCIENCE &amp; ENGINEERING</dd><dt>UNIVERSITY</dt><dd>BENNETT UNIVERSITY</dd><dt>LOCATION</dt><dd>INDIA</dd><dt>INTERESTS</dt><dd>PYTHON / AI / DATA SCIENCE / WEB DEVELOPMENT</dd></dl>
          </div>
        </section>

        <section className="sec" id="interests">
          <p className="label" data-reveal>02 — INTERESTS &amp; LEARNING AREAS</p>
          <h2 className="big" data-reveal>AREAS I EXPLORE.</h2>
          <div className="grid4">
            {areas.map(([h, p], i) => <article className="card" data-reveal key={h}><span className="label">0{i + 1}</span><h3>{h}</h3><p>{p}</p></article>)}
          </div>
        </section>

        <section className="sec" id="work">
          <p className="label" data-reveal>03 — SELECTED PROJECTS</p>
          <h2 className="big" data-reveal>PUBLIC REPOSITORIES.</h2>
          <div className="projects">
            {projects.map(([l, h, p]) => (
              <a className="proj" data-reveal key={h} href="https://github.com/kartike-yadav" target="_blank" rel="noopener noreferrer"><span className="label">{l}</span><h3>{h}</h3><p>{p}</p><b>VIEW ON GITHUB ↗</b></a>
            ))}
          </div>
        </section>

        <section className="sec lab" id="lab">
          <p className="label" data-reveal>04 — CREATIVE LAB</p>
          <h2 className="big" data-reveal>THE EXPERIMENTAL SPACE.</h2>
          <div className="mask" aria-hidden="true">EXPLORE</div>
          <ul className="tags" data-reveal><li>PYTHON VISUAL EXPERIMENTS</li><li>MATHEMATICAL &amp; GEOMETRIC GRAPHICS</li><li>DIGITAL ILLUSTRATION</li><li>TECHNOLOGY &amp; ENGINEERING</li><li>PERSONAL PHOTOGRAPHY</li></ul>
          <p className="muted" data-reveal>The lettering above is a Maurer rose, r = sin(nθ), drawn with Python — the kind of mathematical and geometric visual I enjoy experimenting with. More on Instagram.</p>
        </section>

        <section className="sec contact" id="contact">
          <p className="label" data-reveal>05 — CONTACT</p>
          <h2 className="big" data-reveal>LET’S CREATE SOMETHING INTERESTING.</h2>
          <p data-reveal>Have an idea, a project or an opportunity? Let’s connect.</p>
          <div className="contact__grid">
            <ContactForm />
            <ul className="social" data-reveal>
              <li><a href="https://www.linkedin.com/in/kartikeyadav/" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a></li>
              <li><a href="https://github.com/kartike-yadav" target="_blank" rel="noopener noreferrer">GITHUB ↗</a></li>
              <li><a href="https://www.instagram.com/kartikeonly/" target="_blank" rel="noopener noreferrer">INSTAGRAM ↗</a></li>
            </ul>
          </div>
        </section>
      </main>
      <footer className="foot">
        <div><strong>KARTIKE YADAV</strong><p className="label">COMPUTER SCIENCE / CREATIVE TECHNOLOGY</p></div>
        <nav aria-label="Footer"><a href="#home">HOME</a> / <a href="#about">ABOUT</a> / <a href="#work">WORK</a> / <a href="#contact">CONTACT</a></nav>
        <p className="label">DESIGNED AROUND CURIOSITY. BUILT THROUGH EXPLORATION.</p>
        <p className="label">© <span id="year"></span> KARTIKE YADAV</p>
      </footer>
    </>
  );
}
