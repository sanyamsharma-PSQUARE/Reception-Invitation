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
   page is five candlelit scenes that scroll freely, each photograph fading
   in over the last so there is never an edge between them. */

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

  // An ordinary page that scrolls freely. Each scene's photograph overlaps
  // the one before and fades in from transparent (CSS), so they melt into
  // each other. Words appear once as each scene arrives; nothing is pinned
  // or tied to the scroll position, so it stays smooth on phones.
  useGSAP(() => {
    if (RM) return;
    const film = ref.current;
    const once = (trigger, fn, start = 'top 72%') => ScrollTrigger.create({ trigger, start, once: true, onEnter: fn });
    gsap.utils.toArray('.sc', film).forEach((sc) => {
      const items = sc.querySelectorAll('.tx > *');
      gsap.set(items, { autoAlpha: 0, y: 22 });
      once(sc.querySelector('.tx'), () => {
        gsap.to(items, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'power3.out' });
        if (sc.classList.contains('s-date')) gsap.fromTo(sc.querySelector('.num'), { backgroundPosition: '120% 50%' }, { backgroundPosition: '-20% 50%', duration: 2.2, delay: 0.3, ease: 'power2.inOut' });
      }, 'top 80%');
    });
    document.fonts.ready.then(() => {
      const words = SplitText.create(film.querySelector('.say'), { type: 'words' }).words;
      gsap.set(words, { opacity: 0.14 });
      // the words are lit one by one, like candles down the table
      once(film.querySelector('.say'), () => gsap.to(words, { opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power1.out', delay: 0.4 }), 'top 78%');
      ScrollTrigger.refresh();
    });
  }, { scope: ref });

  return (
    <div className="film" ref={ref}>
      <section className="scene ph" id="hero" aria-label="Block your calendar">
        <div className="frm bg" role="img" aria-label="Ivory roses, lit candles and a wax-sealed envelope on a dark table" />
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
        <i className="glow b" aria-hidden="true" />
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
