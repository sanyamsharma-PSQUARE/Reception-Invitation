import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, RM, root } from './lib/gsap.js';
import { FX } from './lib/fx.js';
import { initTextures } from './lib/textures.js';
import sprites from './components/sprites.js';
import Preloader from './components/Preloader.jsx';
import Opening3D from './components/Opening3D.jsx';
import { RECEPTION as R } from './data/content.js';

initTextures();

/* Block your calendar: the wedding reception of Prabhsimran & Aarzoo.
   A companion to the wedding invitation, built from the same suite: the
   ivory paper, the gold seal, Cormorant and Pinyon, the painted views and the
   sculpted paper. After the envelope it reads as one bright card. */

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

  useGSAP(() => {
    if (RM || !play) return;
    const el = ref.current;
    // The hero words settle in once the card has opened.
    gsap.fromTo('#hero .tx > *', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'power3.out', delay: 0.2 });
    // Everything else arrives once, as it comes into view.
    gsap.utils.toArray('[data-r]', el).forEach((n) => {
      gsap.fromTo(n, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 88%', once: true } });
    });
    // The date card, as in the invitation: the painting unveils, the numeral rises.
    gsap.timeline({ scrollTrigger: { trigger: '.dcrd', start: 'top 72%', once: true } })
      .fromTo('.dcrd .vig', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'power3.inOut' }, 0)
      .fromTo('.dcrd .vig img', { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
      .from('.dcrd .dd', { autoAlpha: 0, y: 8, duration: 0.8, ease: 'power3.out' }, 0.6)
      .from('.dcrd .dnum span', { yPercent: 105, duration: 1.2, ease: 'expo.out' }, 0.7)
      .from('.dcrd .dmy, .dcrd > .dw', { autoAlpha: 0, y: 8, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 0.95)
      .from('.dcrd .rule', { scaleX: 0, duration: 1, ease: 'expo.out' }, 1.15)
      .from('.dcrd .rc > *', { autoAlpha: 0, y: 8, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 1.3);
    // The chandelier lowers gently into the last screen.
    gsap.fromTo('.pf .chand', { yPercent: -18, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: '.pf', start: 'top 60%', once: true } });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, { scope: ref, dependencies: [play] });

  return (
    <div className="film" ref={ref}>
      <section className="ph" id="hero" aria-label="Block your calendar">
        <div className="frm" role="img" aria-label="Painted bougainvillea above a resort lawn with a draped pavilion and fairy lights" />
        <div className="tx">
          <span className="lab">Please block your calendar</span>
          <h1 className="nm"><span className="w">Prabhsimran</span><span className="amp">&amp;</span><span className="w">Aarzoo</span></h1>
          <svg className="rule" viewBox="0 0 200 20" aria-hidden="true"><use href="#rule" /></svg>
          <p className="inv">for our wedding reception</p>
        </div>
      </section>

      <section className="pw2 say">
        <div className="wrap">
          <p className="grace" data-r="">With joy in our hearts</p>
          <svg className="rule" aria-hidden="true"><use href="#rule" /></svg>
          <p className="stm" data-r="">We are hosting a reception to celebrate our marriage, and the evening would not feel complete without you.</p>
        </div>
      </section>

      <section className="sec dsec" id="date">
        <div className="hd"><h2 data-r="">Save the evening</h2><p data-r="">Monday, the first of February</p></div>
        <div className="dstage">
          <div className="dcrd">
            <div className="vig"><img src="art/pavilion.webp" alt="Painting of a draped reception pavilion with chandeliers at sunset" loading="lazy" /></div>
            <p className="dd">Monday</p>
            <p className="dnum" aria-label="1"><span>1</span></p>
            <p className="dmy">February 2027</p>
            <p className="dw">The reception</p>
            <svg className="rule" aria-hidden="true"><use href="#rule" /></svg>
            <div className="rc"><p className="rtm">8 pm</p><p className="rct">at AKM Resorts, Zirakpur</p></div>
          </div>
        </div>
        <p className="left" data-r="">{left}</p>
        <a className="btn fill" href={R.calendarUrl} target="_blank" rel="noopener" data-r="">Add to calendar</a>
      </section>

      <section className="court">
        <div className="hd"><h2 data-r="">The venue</h2><p data-r="">Where we will celebrate</p></div>
        <figure data-r=""><img src="art/lawn.webp" alt="Painting of the resort lawn at sunset with a draped pavilion and fairy lights" loading="lazy" /></figure>
        <h3 data-r="">{R.venue}</h3>
        <p className="ven" data-r="">{R.address[0]}<br />{R.address[1]}</p>
        <a className="btn" href={R.maps} target="_blank" rel="noopener" data-r="">Directions</a>
      </section>

      <footer className="pf" id="fin">
        <img className="chand" src="art/ev-reception.webp" alt="" aria-hidden="true" />
        <div className="tx">
          <span className="lab">With love</span>
          <p className="nm">Prabhsimran<span className="amp">&amp;</span>Aarzoo</p>
          <p className="fy">and the Singh &amp; Garg families</p>
          <p className="ft">Formal invitation to follow</p>
        </div>
        <div className="waves" aria-hidden="true" />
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
