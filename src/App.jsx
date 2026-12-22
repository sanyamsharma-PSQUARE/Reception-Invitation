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
   An evening companion to the wedding invitation. After the envelope, the
   page is one film of five candlelit scenes held in a single frame: the
   screen stays still, scrolling crossfades from one scene to the next, and
   it settles on each scene whole. */

const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function timeLeft() {
  const m = Math.floor((Date.parse(R.at) - Date.now()) / 60000);
  if (m <= 0) return m > -6 * 60 ? 'Tonight is the night' : 'Thank you for celebrating with us';
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60);
  return d > 0 ? `${plural(d, 'day')} and ${plural(h, 'hour')} to go` : `${plural(h, 'hour')} to go`;
}

function Film({ play }) {
  const ref = useRef(null);
  const [left, setLeft] = useState(timeLeft);
  useEffect(() => { const id = setInterval(() => setLeft(timeLeft()), 30000); return () => clearInterval(id); }, []);
  useEffect(() => { if (play && !RM) FX.motes(true); }, [play]);

  useGSAP(() => {
    if (RM) return; // reduced motion: the scenes simply follow one another
    const film = ref.current;
    const scenes = gsap.utils.toArray('.scene', film);
    film.classList.add('held');
    gsap.set(scenes.slice(1), { autoAlpha: 0 });

    let words = [];
    const build = () => {
      const tl = gsap.timeline({ defaults: { ease: 'none' } });
      // every scene change is the same length, so each scroll lands on one scene
      const SEG = 1.8, REST = 1.45;
      tl.addLabel('s0', 0);
      scenes.forEach((sc, i) => {
        if (!i) return;
        const prev = scenes[i - 1], at = 0.3 + (i - 1) * SEG;
        // the outgoing scene drifts back into the dark
        tl.to(prev.querySelector('.bg'), { scale: 1.08, duration: 1, ease: 'power1.in' }, at)
          .to(prev.querySelector('.tx'), { autoAlpha: 0, y: -36, duration: 0.55, ease: 'power2.in' }, at)
          .to(prev, { autoAlpha: 0, duration: 0.7, ease: 'power1.inOut' }, at + 0.3)
          // the next settles in from slightly close, like a camera finding focus
          .fromTo(sc, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7, ease: 'power1.inOut' }, at + 0.15)
          .fromTo(sc.querySelector('.bg'), { scale: 1.14 }, { scale: 1, duration: 1.2, ease: 'power2.out' }, at + 0.15)
          .fromTo(sc.querySelectorAll('.tx > *'), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out' }, at + 0.55);
        if (sc.classList.contains('s-table') && words.length) {
          tl.fromTo(words, { opacity: 0.14 }, { opacity: 1, duration: 0.4, stagger: { amount: 0.4 } }, at + 0.6);
        }
        if (sc.classList.contains('s-date')) {
          tl.fromTo(sc.querySelector('.num'), { backgroundPosition: '120% 50%' }, { backgroundPosition: '-20% 50%', duration: 0.7, ease: 'power1.inOut' }, at + 0.7);
        }
        tl.addLabel(`s${i}`, at + REST).set({}, {}, at + SEG);
      });
      return tl;
    };

    let st;
    const start = () => {
      const tl = build();
      const per = innerHeight * 0.9; // scroll distance for each scene change
      st = ScrollTrigger.create({
        trigger: film, start: 'top top', end: () => `+=${per * (scenes.length - 1)}`,
        pin: true, scrub: 0.7, animation: tl, anticipatePin: 1, invalidateOnRefresh: true,
        snap: { snapTo: 'labelsDirectional', inertia: false, duration: { min: 0.4, max: 0.9 }, delay: 0.06, ease: 'power2.inOut' },
      });
    };
    document.fonts.ready.then(() => {
      words = SplitText.create(film.querySelector('.say'), { type: 'words' }).words;
      start();
      ScrollTrigger.refresh();
      if (/[?&]debugfilm/.test(location.search)) window.__film = st;
    });
    return () => { st && st.kill(); film.classList.remove('held'); };
  }, { scope: ref });

  return (
    <div className="film" ref={ref}>
      <section className="scene ph" id="hero" aria-label="Block your calendar">
        <div className="frm bg" role="img" aria-label="Painting of a lit haveli at night under floating lanterns" />
        <div className="tx">
          <span className="lab">Please block your calendar</span>
          <h1 className="nm"><span className="w">Prabhsimran</span><span className="amp">&amp;</span><span className="w">Aarzoo</span></h1>
          <svg className="rule" viewBox="0 0 200 20" aria-hidden="true"><use href="#rule" /></svg>
          <p className="inv">for our wedding reception</p>
        </div>
      </section>

      <section className="scene sc s-table" aria-label="An evening together">
        <div className="bg" role="img" aria-label="A long reception table set with ivory roses and lit candles" />
        <div className="tx">
          <span className="lab">An evening together</span>
          <p className="say">We are hosting a reception to celebrate our marriage, and the evening would not feel complete without you.</p>
        </div>
      </section>

      <section className="scene sc s-date" id="date" aria-label="Monday, 1 February 2027 at 8 pm">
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

      <section className="scene sc s-path" aria-label="The venue">
        <div className="bg" role="img" aria-label="A garden path lined with lanterns leading to a lit archway" />
        <div className="tx">
          <span className="lab">The venue</span>
          <h2 className="vn">{R.venue}</h2>
          <p className="ad">{R.address[0]}<br />{R.address[1]}</p>
          <div className="acts"><a className="btn" href={R.maps} target="_blank" rel="noopener">Directions</a></div>
        </div>
      </section>

      <footer className="scene sc pf" id="fin">
        <div className="bg" role="img" aria-label="A lit crystal chandelier above ivory roses and candles" />
        <div className="tx">
          <span className="lab">With love</span>
          <p className="nm">Prabhsimran<span className="amp">&amp;</span>Aarzoo</p>
          <p className="fy">and the Singh &amp; Garg families</p>
          <svg className="rule" aria-hidden="true"><use href="#rule" /></svg>
          <p className="ft">Formal invitation to follow</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const app = useRef(null);
  const [phase, setPhase] = useState('loading');
  const [stageGone, setStageGone] = useState(false);
  const [preGone, setPreGone] = useState(false);

  useEffect(() => { FX.init(); }, []);
  useEffect(() => { root.classList.toggle('lock', phase !== 'open'); }, [phase]);

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: sprites }} />
      {!preGone && <Preloader onDone={() => { setPhase('envelope'); setTimeout(() => setPreGone(true), 1200); }} />}
      {!stageGone && <Opening3D active={phase !== 'loading'} onOpen={() => { scrollTo(0, 0); setPhase('open'); }} onGone={() => setStageGone(true)} />}
      <canvas id="fx" aria-hidden="true" />
      <main id="app" ref={app}>
        <Film play={phase === 'open'} />
      </main>
    </>
  );
}
