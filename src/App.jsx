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

/* The words are lit one by one as they pass, like candles being lit;
   then the date, set large and off-centre like a magazine page. */
function Statement() {
  const ref = useRef(null);
  useGSAP(() => {
    document.fonts.ready.then(() => {
      const split = SplitText.create(ref.current.querySelector('.say'), { type: 'words' });
      if (RM) return;
      gsap.fromTo(split.words, { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: '.say', start: 'top 82%', end: 'bottom 58%', scrub: 0.5 } });
      gsap.timeline({ scrollTrigger: { trigger: '.big', start: 'top 78%', once: true } })
        .from('.big .d span', { yPercent: 105, duration: 1.4, stagger: 0.08, ease: 'expo.out' }, 0)
        .from('.big .side > *', { autoAlpha: 0, x: -14, duration: 1, stagger: 0.1, ease: 'expo.out' }, 0.25)
        .from('.big .bar', { scaleX: 0, duration: 1.2, ease: 'expo.inOut' }, 0.2);
    });
  }, { scope: ref });
  return (
    <section className="st" id="date" ref={ref}>
      <p className="say">We are hosting a reception to celebrate our marriage, and the evening would not feel complete without you.</p>
      <div className="big">
        <p className="d" aria-label="1"><span>0</span><span>1</span></p>
        <div className="side">
          <p className="m">February</p>
          <p className="y">2027</p>
          <p className="t">Monday, <i>eight in the evening</i></p>
        </div>
        <span className="bar" aria-hidden="true" />
      </div>
    </section>
  );
}

const BAND = ['Block your calendar', 'Monday 1 February 2027', 'AKM Resorts, Zirakpur'];
function Band() {
  const row = BAND.map((t, i) => <span key={i}>{t}<i aria-hidden="true">&#10022;</i></span>);
  return (
    <div className="band" aria-label={BAND.join(', ')}>
      <div className="track" aria-hidden="true"><div>{row}</div><div>{row}</div></div>
    </div>
  );
}

/* The evening pass: an ivory ticket, perforated, with a stub to tear off.
   Tearing it adds the evening to the guest's calendar. */
function Pass() {
  const ref = useRef(null);
  const [torn, setTorn] = useState(false);
  const [left, setLeft] = useState(timeLeft);
  useEffect(() => { const id = setInterval(() => setLeft(timeLeft()), 30000); return () => clearInterval(id); }, []);
  const { contextSafe } = useGSAP(() => {
    if (RM) return;
    gsap.timeline({ scrollTrigger: { trigger: '.tk', start: 'top 75%', once: true } })
      .from('.tk', { y: 60, rotation: -3, autoAlpha: 0, duration: 1.5, ease: 'expo.out' }, 0)
      .from('.tk-main > *', { autoAlpha: 0, y: 10, duration: 0.9, stagger: 0.07, ease: 'power3.out' }, 0.35);
    // the gold foil catches the light as the pass moves through the screen
    gsap.fromTo('.tk .foil', { backgroundPosition: '0% 50%' }, { backgroundPosition: '100% 50%', ease: 'none', scrollTrigger: { trigger: '.tk', start: 'top bottom', end: 'bottom top', scrub: true } });
  }, { scope: ref });
  const tear = contextSafe(() => {
    // the link opens the calendar itself; this only animates the stub away
    if (torn) return;
    setTorn(true);
    if (navigator.vibrate) navigator.vibrate(12);
    if (RM) { gsap.set('.tk-stub', { autoAlpha: 0 }); return; }
    gsap.timeline()
      .to('.tk-stub', { rotation: -2, x: -3, duration: 0.12, ease: 'power1.inOut', yoyo: true, repeat: 1 })
      .to('.tk-stub', { y: 140, rotation: 9, x: 24, autoAlpha: 0, duration: 0.9, ease: 'power2.in' })
      .from('.tk-after > *', { autoAlpha: 0, y: 10, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, '-=0.3');
  });
  return (
    <section className="sec pass" ref={ref}>
      <div className="hd"><h2 data-split="">Your evening pass</h2><p data-r="">Keep it, then tear off the stub to save the date</p></div>
      <div className={`tk${torn ? ' torn' : ''}`}>
        <div className="tk-main">
          <div className="tk-top"><span>The reception</span><span>No. 0102</span></div>
          <p className="tk-nm foil"><span>Prabhsimran</span><span><i>&amp;</i> Aarzoo</span></p>
          <dl className="tk-f">
            <div><dt>Date</dt><dd>Mon, 1 Feb 2027</dd></div>
            <div><dt>Time</dt><dd>8 PM</dd></div>
            <div className="w"><dt>Venue</dt><dd>{R.venue}<span>{R.address[0]}<br />{R.address[1]}</span></dd></div>
          </dl>
          <div className="tk-for"><span>Admit</span><b>You &amp; your family</b></div>
        </div>
        <div className="tk-tail">
        <div className="tk-stub">
          <p className="tk-left">{left}</p>
          <a className="btn fill" href={R.calendarUrl} target="_blank" rel="noopener" onClick={tear}>Add to calendar</a>
        </div>
        <div className="tk-after" aria-live="polite">
          {torn && <><p className="s">See you on the evening of 1 February</p><a className="lnk" href={R.calendarUrl} target="_blank" rel="noopener">Open the calendar again</a></>}
        </div>
        </div>
      </div>
      <div className="acts" data-r=""><a className="btn" href={R.maps} target="_blank" rel="noopener">Directions to AKM Resorts</a></div>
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
        <Statement />
        <Band />
        <Pass />
        <Close />
      </main>
    </>
  );
}
