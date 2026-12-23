import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, RM, root } from './lib/gsap.js';
import { FX } from './lib/fx.js';
import { initTextures } from './lib/textures.js';
import sprites from './components/sprites.js';
import Preloader from './components/Preloader.jsx';
import Opening3D from './components/Opening3D.jsx';
import { RECEPTION as R } from './data/content.js';
import Rsvp from './components/Rsvp.jsx';
import Music from './components/Music.jsx';

initTextures();

/* Block your calendar: the wedding reception of Prabhsimran & Aarzoo.
   A companion to the wedding invitation, built from the same suite: the
   ivory paper, the gold seal, Cormorant and Pinyon, the painted views and the
   sculpted paper. After the envelope it reads as one bright card. */

const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
// R.at carries its own +05:30 offset, so the countdown is exact in any time zone
function parts() {
  const ms = Date.parse(R.at) - Date.now();
  if (ms <= 0) return null;
  const t = Math.floor(ms / 1000);
  return { d: Math.floor(t / 86400), h: Math.floor((t % 86400) / 3600), m: Math.floor((t % 3600) / 60), s: t % 60 };
}
const two = (n) => String(n).padStart(2, '0');
const icsHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(R.ics)}`;

function Film({ play }) {
  const ref = useRef(null);
  const [left, setLeft] = useState(parts);
  useEffect(() => { const id = setInterval(() => setLeft(parts()), 1000); return () => clearInterval(id); }, []);

  useGSAP(() => {
    if (RM || !play) return;
    const el = ref.current;
    // The hero words settle in once the card has opened.
    // The card that left the envelope already shows the names, so they stay;
    // the scene comes alive around them like the end of a title sequence.
    const hero = el.querySelector('#hero');
    hero.classList.add('alive');
    gsap.timeline({ delay: 0.15 })
      .fromTo('#hero .nm', { letterSpacing: '0.02em' }, { letterSpacing: '-0.005em', duration: 2.4, ease: 'power3.out' }, 0)
      .fromTo('#hero .rule', { scaleX: 0.4, autoAlpha: 0.4 }, { scaleX: 1, autoAlpha: 1, duration: 1.6, ease: 'expo.out' }, 0.5)
      .fromTo('#hero .sun', { autoAlpha: 0 }, { autoAlpha: 1, duration: 3, ease: 'sine.inOut' }, 0.3)
      .fromTo('#hero .grn', { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.4, ease: 'sine.inOut' }, 0.6);
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    // Leaving the hero: the garden sinks slowly, the flowers in front pass a
    // little faster, and the foot of the painting melts into the paper below.
    gsap.to('#hero .fade', { autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: '60% top', scrub: true } });
    if (fine) {
      const st = { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('#hero .lg', { yPercent: 5, ease: 'none', scrollTrigger: st });
      gsap.to('#hero .lt', { yPercent: -4, ease: 'none', scrollTrigger: st });
      gsap.to('#hero .lf', { yPercent: -9, ease: 'none', scrollTrigger: st });
      gsap.to('#hero .tx', { yPercent: -10, ease: 'none', scrollTrigger: st });
      // and a breath of depth under the pointer, on desktop only
      const qx = (sel, k) => gsap.quickTo(sel, 'x', { duration: 1.4, ease: 'power3.out' });
      const qy = (sel) => gsap.quickTo(sel, 'y', { duration: 1.4, ease: 'power3.out' });
      const L = [['#hero .lg', 4], ['#hero .lt', 9], ['#hero .lf', 14]].map(([s, k]) => [qx(s), qy(s), k]);
      const move = (e) => {
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        L.forEach(([fx, fy, k]) => { fx(-nx * k); fy(-ny * k * 0.6); });
      };
      hero.addEventListener('pointermove', move);
      hero.addEventListener('pointerleave', () => L.forEach(([fx, fy]) => { fx(0); fy(0); }));
    }
    // Paintings drift gently inside their frames as they pass.
    gsap.utils.toArray('.court figure img', el).forEach((img) => {
      gsap.fromTo(img, { yPercent: -4, scale: 1.08 }, { yPercent: 4, scale: 1.08, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    // The ornament under the invitation line draws itself, like ink spreading.
    gsap.from('.say .rule', { scaleX: 0, autoAlpha: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.say .rule', start: 'top 85%', once: true } });
    // Everything else arrives once, as it comes into view.
    gsap.utils.toArray('[data-r]', el).forEach((n) => {
      gsap.fromTo(n, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 88%', once: true } });
    });
    // The date card, as in the invitation: the painting unveils, the numeral rises.
    gsap.timeline({ scrollTrigger: { trigger: '.dcrd', start: 'top 72%', once: true } })
      // the clip is removed once the painting is revealed, so it never cuts the arch's frame
      .fromTo('.dcrd .vig', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'power3.inOut', clearProps: 'clipPath' }, 0)
      .fromTo('.dcrd .vig img', { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
      .from('.dcrd .dd', { autoAlpha: 0, y: 8, duration: 0.8, ease: 'power3.out' }, 0.6)
      .from('.dcrd .dnum span', { yPercent: 105, duration: 1.2, ease: 'expo.out' }, 0.7)
      .from('.dcrd .dmy, .dcrd > .dw', { autoAlpha: 0, y: 8, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 0.95)
      .from('.dcrd .rule', { scaleX: 0, duration: 1, ease: 'expo.out' }, 1.15)
      .from('.dcrd .rc > *', { autoAlpha: 0, y: 8, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 1.3);
    // The chandelier lowers into the last screen, then the words follow it.
    gsap.timeline({ scrollTrigger: { trigger: '.pf', start: 'top 60%', once: true } })
      .fromTo('.pf .chand', { yPercent: -18, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.8, ease: 'power3.out' }, 0)
      .fromTo('.pf .tx > *', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.14, ease: 'power3.out' }, 0.5);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, { scope: ref, dependencies: [play] });

  return (
    <div className="film" ref={ref}>
      <section className="ph" id="hero" aria-label="Block your calendar">
        <div className="frm" role="img" aria-label="Painted bougainvillea above a resort lawn with a draped pavilion and fairy lights" />
        {/* the same painting in layers: garden, blossoms above, flowers in front.
            At rest they recombine into the picture above, pixel for pixel. */}
        <div className="hl" aria-hidden="true">
          <i className="lg" /><i className="sun" /><i className="lt" /><i className="lf" />
        </div>
        <i className="grn" aria-hidden="true" />
        <i className="fade" aria-hidden="true" />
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
            <div className="rc"><p className="rtm">8 pm</p><p className="rvn">{R.venue}</p><p className="rct"><span>{R.address[0]}</span><span>{R.address[1]}</span></p></div>
          </div>
        </div>
        {left ? (
          <div className="cd" data-r="" role="timer" aria-label={`${left.d} days, ${left.h} hours and ${left.m} minutes to the reception`}>
            {[['d', 'days'], ['h', 'hours'], ['m', 'minutes'], ['s', 'seconds']].map(([k, w]) => (
              <span key={k} aria-hidden="true"><b>{k === 'd' ? left.d : two(left[k])}</b><small>{w}</small></span>
            ))}
          </div>
        ) : <p className="left" data-r="">Thank you for celebrating with us</p>}
        <div className="cal" data-r="">
          <a className="btn fill" href={R.calendarUrl} target="_blank" rel="noopener" aria-label="Add the reception to Google Calendar (opens a new tab)">Add to Google Calendar</a>
          <a className="lnk" href={icsHref} download="Prabhsimran-Aarzoo-reception.ics">or add to Apple Calendar, Outlook and others</a>
        </div>
      </section>

      <section className="court">
        <div className="hd"><h2 data-r="">The venue</h2><p data-r="">Where we will celebrate</p></div>
        <figure data-r=""><img src="art/lawn.webp" alt="Painting of the resort lawn at sunset with a draped pavilion and fairy lights" loading="lazy" /></figure>
        <h3 data-r="">{R.venue}</h3>
        <p className="ven" data-r="">{R.address[0]}<br />{R.address[1]}</p>
        <a className="btn" href={R.maps} target="_blank" rel="noopener" data-r="" aria-label="Get directions to AKM Resorts in Google Maps (opens a new tab)">Get directions</a>
      </section>

      <Rsvp />

      <footer className="pf" id="fin">
        <img className="chand" src="art/ev-reception.webp" alt="" aria-hidden="true" />
        <div className="tx">
          <span className="lab">With love</span>
          <p className="nm">Prabhsimran<span className="amp">&amp;</span>Aarzoo</p>
          <p className="fy">and the Singh &amp; Garg families</p>
          <p className="ty">Thank you for keeping the evening for us.</p>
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
      <Music show={phase === 'open'} />
    </>
  );
}
