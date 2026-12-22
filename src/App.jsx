import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, SplitText, RM, root } from './lib/gsap.js';
import { FX } from './lib/fx.js';
import { initTextures } from './lib/textures.js';
import sprites from './components/sprites.js';
import Preloader from './components/Preloader.jsx';
import Opening3D from './components/Opening3D.jsx';
import { RECEPTION as R } from './data/content.js';

initTextures();

/* Block your calendar: the wedding reception of Prabhsimran & Aarzoo.
   An evening companion to the wedding invitation: the same envelope and
   wax seal, then the night haveli, the date circled on a calendar card,
   the venue under a chandelier, and a formal invitation to follow. */

function Hero({ play }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (play && !RM) FX.motes(true);
    gsap.to('.ph .frm', { yPercent: 5, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } });
  }, { scope: ref, dependencies: [play] });
  return (
    <section className="ph" id="hero" ref={ref} aria-label="Block your calendar">
      <div className="frm" role="img" aria-label="Painting of a lit haveli at night under floating lanterns" />
      <div className="tx">
        <span className="lab">Please block your calendar</span>
        <h1 className="nm"><span className="w">Prabhsimran</span><span className="amp">&amp;</span><span className="w">Aarzoo</span></h1>
        <svg className="rule" viewBox="0 0 200 20" aria-hidden="true"><use href="#rule" /></svg>
        <p className="inv">for our wedding reception</p>
      </div>
    </section>
  );
}

const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function timeLeft() {
  const m = Math.floor((Date.parse(R.at) - Date.now()) / 60000);
  if (m <= 0) return m > -6 * 60 ? 'Tonight is the night' : 'Thank you for celebrating with us';
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60);
  return d > 0 ? `${plural(d, 'day')} and ${plural(h, 'hour')} to go` : `${plural(h, 'hour')} to go`;
}

// February 2027 starts on a Monday and is exactly four weeks long.
const DAYS = Array.from({ length: 28 }, (_, i) => i + 1);

function Calendar() {
  const ref = useRef(null);
  const [left, setLeft] = useState(timeLeft);
  useEffect(() => { const id = setInterval(() => setLeft(timeLeft()), 30000); return () => clearInterval(id); }, []);
  useGSAP(() => {
    if (RM) return;
    gsap.timeline({ scrollTrigger: { trigger: '.rcal', start: 'top 70%', once: true } })
      .from('.rcal', { y: 30, autoAlpha: 0, duration: 1.2, ease: 'power3.out' }, 0)
      .from('.rcal .cg span', { autoAlpha: 0, duration: 0.5, stagger: 0.015, ease: 'power1.out' }, 0.35)
      // the date is circled by hand, in ink
      .fromTo('.rcal .ink path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 1)
      .from('.rcal .when > *', { autoAlpha: 0, y: 8, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 1.6);
  }, { scope: ref });
  return (
    <section className="sec rsec" id="date" ref={ref}>
      <div className="hd"><h2 data-split="">Monday, 1 February</h2><p data-r="">An evening to celebrate together</p></div>
      <div className="rcal">
        <p className="mo">February 2027</p>
        <div className="cw" aria-hidden="true">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i}>{d}</span>)}</div>
        <div className="cg" role="img" aria-label="February 2027 calendar with Monday the 1st circled">
          {DAYS.map((d) => <span key={d} className={d === 1 ? 'on' : undefined}>{d}</span>)}
          <svg className="ink" viewBox="0 0 100 84" aria-hidden="true"><path pathLength="1" d="M70 12 C48 1 18 8 11 32 C4 58 26 77 54 75 C82 73 96 54 90 34 C85 16 62 6 36 11" /></svg>
        </div>
        <svg className="rule" aria-hidden="true"><use href="#rule" /></svg>
        <div className="when">
          <p className="tm"><span>8 pm</span></p>
          <p className="dw">The reception</p>
        </div>
      </div>
      <p className="left" data-r="">{left}</p>
      <div className="acts" data-r=""><a className="btn fill" href={R.calendarUrl} target="_blank" rel="noopener">Add to calendar</a></div>
    </section>
  );
}

function Venue() {
  return (
    <section className="sec rven">
      <div className="hd"><h2 data-split="">The venue</h2><p data-r="">Where we will celebrate</p></div>
      <h3 data-r="">{R.venue}</h3>
      <p className="ven" data-r="">{R.address[0]}<br />{R.address[1]}</p>
      <div className="acts" data-r=""><a className="btn" href={R.maps} target="_blank" rel="noopener">Directions</a></div>
    </section>
  );
}

function Close() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.fromTo('.pf .bg', { yPercent: -3 }, { yPercent: 2, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: true } });
    if (!RM) gsap.from('.pf .tx > *', { autoAlpha: 0, y: 18, duration: 1.4, stagger: 0.16, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 55%', once: true } });
  }, { scope: ref });
  return (
    <footer className="pf" id="fin" ref={ref}>
      <div className="bg" role="img" aria-label="A lit crystal chandelier above ivory roses and candles" />
      <div className="tx">
        <span className="lab">With love</span>
        <p className="nm">Prabhsimran<span className="amp">&amp;</span>Aarzoo</p>
        <p className="fy">and the Singh &amp; Garg families</p>
        <svg className="rule" aria-hidden="true"><use href="#rule" /></svg>
        <p className="ft">Formal invitation to follow</p>
      </div>
    </footer>
  );
}

export default function App() {
  const app = useRef(null);
  const [phase, setPhase] = useState('loading');
  const [stageGone, setStageGone] = useState(false);
  const [preGone, setPreGone] = useState(false);

  useEffect(() => { FX.init(); }, []);
  useEffect(() => { root.classList.toggle('lock', phase !== 'open'); }, [phase]);

  useGSAP(() => {
    if (RM) { gsap.set('[data-r]', { autoAlpha: 1 }); return; }
    gsap.utils.toArray('[data-r]').forEach((el) => {
      gsap.fromTo(el, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    document.fonts.ready.then(() => {
      gsap.utils.toArray('[data-split]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines', mask: 'lines', autoSplit: true,
          onSplit: (s) => gsap.from(s.lines, { yPercent: 108, duration: 1.15, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }),
        });
      });
      ScrollTrigger.refresh();
    });
  }, { scope: app });

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: sprites }} />
      {!preGone && <Preloader onDone={() => { setPhase('envelope'); setTimeout(() => setPreGone(true), 1200); }} />}
      {!stageGone && <Opening3D active={phase !== 'loading'} onOpen={() => { scrollTo(0, 0); setPhase('open'); }} onGone={() => setStageGone(true)} />}
      <canvas id="fx" aria-hidden="true" />
      <main id="app" ref={app}>
        <Hero play={phase === 'open'} />
        <Calendar />
        <Venue />
        <Close />
      </main>
    </>
  );
}
