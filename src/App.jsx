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

/* Each part of the evening is a scene: a photograph lit only by candles,
   a few lines of type set in the dark space it leaves. The photographs
   drift a little slower than the page, so the scenes feel deep. */
function useDrift(ref) {
  useGSAP(() => {
    if (RM) return;
    gsap.fromTo(ref.current.querySelector('.bg'), { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
  }, { scope: ref });
}

function Table() {
  const ref = useRef(null);
  useDrift(ref);
  useGSAP(() => {
    document.fonts.ready.then(() => {
      const split = SplitText.create(ref.current.querySelector('.say'), { type: 'words' });
      if (RM) return;
      // the words are lit one by one, like candles down the table
      gsap.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: '.say', start: 'top 80%', end: 'bottom 52%', scrub: 0.5 } });
    });
  }, { scope: ref });
  return (
    <section className="sc s-table" ref={ref}>
      <div className="bg" role="img" aria-label="A long reception table set with ivory roses and lit candles" />
      <div className="tx">
        <span className="lab" data-r="">An evening together</span>
        <p className="say">We are hosting a reception to celebrate our marriage, and the evening would not feel complete without you.</p>
      </div>
    </section>
  );
}

function DateScene() {
  const ref = useRef(null);
  const [left, setLeft] = useState(timeLeft);
  useEffect(() => { const id = setInterval(() => setLeft(timeLeft()), 30000); return () => clearInterval(id); }, []);
  useDrift(ref);
  useGSAP(() => {
    if (RM) return;
    gsap.timeline({ scrollTrigger: { trigger: '.s-date .tx', start: 'top 72%', once: true } })
      .from('.s-date .lab', { autoAlpha: 0, y: 8, duration: 0.9, ease: 'power3.out' }, 0)
      .from('.s-date .num', { yPercent: 40, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0.1)
      // a single sweep of light across the gold numeral, as a candle passes
      .fromTo('.s-date .num', { backgroundPosition: '120% 50%' }, { backgroundPosition: '-20% 50%', duration: 2.2, ease: 'power2.inOut' }, 0.3)
      .from('.s-date .mo, .s-date .rule, .s-date .tm, .s-date .dw', { autoAlpha: 0, y: 10, duration: 1, stagger: 0.09, ease: 'power3.out' }, 0.7)
      .from('.s-date .left, .s-date .acts', { autoAlpha: 0, y: 10, duration: 1, stagger: 0.1, ease: 'power3.out' }, 1.2);
  }, { scope: ref });
  return (
    <section className="sc s-date" id="date" ref={ref}>
      <div className="bg" role="img" aria-label="Midnight velvet with ivory roses and two candles" />
      <i className="glow a" aria-hidden="true" /><i className="glow b" aria-hidden="true" />
      <div className="tx">
        <span className="lab">Monday</span>
        <p className="num" aria-label="1 February 2027">1</p>
        <p className="mo">February 2027</p>
        <svg className="rule" aria-hidden="true"><use href="#rule" /></svg>
        <p className="tm"><span>8 pm</span></p>
        <p className="dw">The reception</p>
        <p className="left">{left}</p>
        <div className="acts"><a className="btn fill" href={R.calendarUrl} target="_blank" rel="noopener">Add to calendar</a></div>
      </div>
    </section>
  );
}

function Path() {
  const ref = useRef(null);
  useDrift(ref);
  useGSAP(() => {
    if (RM) return;
    gsap.from('.s-path .tx > *', { autoAlpha: 0, y: 12, duration: 1.1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.s-path .tx', start: 'top 75%', once: true } });
  }, { scope: ref });
  return (
    <section className="sc s-path" ref={ref}>
      <div className="bg" role="img" aria-label="A garden path lined with lanterns leading to a lit archway" />
      <div className="tx">
        <span className="lab">The venue</span>
        <h2 className="vn">{R.venue}</h2>
        <p className="ad">{R.address[0]}<br />{R.address[1]}</p>
        <div className="acts"><a className="btn" href={R.maps} target="_blank" rel="noopener">Directions</a></div>
      </div>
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
        <Table />
        <DateScene />
        <Path />
        <Close />
      </main>
    </>
  );
}
