import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, SplitText, RM, root } from './lib/gsap.js';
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
   ivory paper, the gold seal, Cinzel and Cormorant, and one gold rule. After the envelope it reads as one bright card. */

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

/* the one ornament, and the couple's names, each written once */
const Rule = ({ rv, cv }) => <svg className="rule" viewBox="0 0 200 20" aria-hidden="true" data-rv={rv} data-cv={cv}><use href="#rule" /></svg>;
const Names = () => (
  <><span className="w">Prabhsimran</span><span className="amp"><i className="hair" aria-hidden="true" />&amp;<i className="hair" aria-hidden="true" /></span><span className="w">Aarzoo</span></>
);

function Film({ play }) {
  const ref = useRef(null);
  const [left, setLeft] = useState(parts);
  useEffect(() => { const id = setInterval(() => setLeft(parts()), 1000); return () => clearInterval(id); }, []);

  useGSAP(() => {
    if (RM || !play) return;
    const el = ref.current;
    const q = (sel) => gsap.utils.toArray(sel, el);
    // ---- Hero. The card that left the envelope is a picture of this hero, so
    // the lettering must not move at the hand-off. Only light comes alive.
    gsap.timeline({ delay: 0.3 })
      .to('.ph .grn', { opacity: 1, duration: 2.4, ease: 'sine.inOut' }, 0)
      .to('.ph .glow', { opacity: 0.8, duration: 2.6, ease: 'sine.inOut' }, 0);
    // Leaving it, the palace comes a little closer and the words drift up into the haze.
    const leave = { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.ph .frm', { scale: 1.07, ease: 'none', scrollTrigger: leave });
    gsap.to('.ph .tx', { yPercent: -14, ease: 'none', scrollTrigger: leave });
    gsap.to('.ph .fade', { opacity: 1, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: '60% top', scrub: true } });

    // ---- One reveal language for the whole card:
    //   capitals are struck letter by letter from the centre outwards,
    //   the gold rule is drawn from its diamond outwards,
    //   sentences rise line by line from behind their own baseline.
    const capitals = (tl, n, at) => {
      // note where each letter sits (kerning included) and hold it there while split,
      // so nothing shifts when the plain line is put back
      const at0 = [], r = document.createRange(), w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
      for (let t = w.nextNode(); t; t = w.nextNode()) for (let i = 0; i < t.length; i++) {
        if (!t.data[i].trim()) continue;
        r.setStart(t, i); r.setEnd(t, i + 1); at0.push(r.getBoundingClientRect().left);
      }
      const sp = SplitText.create(n, { type: 'words,chars', wordsClass: 'sw', charsClass: 'sc' });
      const at1 = sp.chars.map((c) => c.getBoundingClientRect().left);
      if (at0.length === at1.length) sp.chars.forEach((c, i) => { c.style.position = 'relative'; c.style.left = `${at0[i] - at1[i]}px`; });
      tl.from(sp.chars, { opacity: 0, yPercent: 45, duration: 0.9, ease: 'expo.out', stagger: { each: 0.028, from: 'center' }, onComplete: () => sp.revert() }, at);
    };
    const rule = (tl, n, at) => tl.from(n, { scaleX: 0, opacity: 0, duration: 1.1, ease: 'expo.out' }, at);
    const lines = (tl, n, at) => {
      const sp = SplitText.create(n, { type: 'lines', mask: 'lines' });
      tl.from(sp.lines, { yPercent: 105, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09, onComplete: () => sp.revert() }, at);
    };
    const rise = (tl, n, at) => tl.from(n, { y: 16, opacity: 0, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity' }, at);
    const kinds = { capitals, rule, lines, rise };
    const sequence = (tl, nodes, at = 0, step = 0.16) => nodes.forEach((n, i) => kinds[n.dataset.rv](tl, n, at + i * step));

    q('[data-seq]').forEach((box) => sequence(
      gsap.timeline({ scrollTrigger: { trigger: box, start: 'top 84%', once: true } }),
      gsap.utils.toArray('[data-rv]', box),
    ));

    // ---- Date card: it is laid on the page, its arch window opens, one pass of
    // light crosses the paper, and the date is set in reading order.
    gsap.set('.dcrd', { transformPerspective: 900 });
    const card = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: '.dstage', start: 'top 82%', once: true } });
    card
      .from('.dcrd', { y: 56, rotationX: 8, scale: 0.96, opacity: 0, duration: 1.3, ease: 'expo.out' }, 0)
      .fromTo('.vig', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 3px 3px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 3px 3px)', duration: 1.3, ease: 'power3.inOut', clearProps: 'clipPath' }, 0.15)
      .from('.vig img', { scale: 1.2, duration: 2.4, ease: 'power2.out' }, 0.15)
      .set('.shine', { opacity: 1 }, 0.7)
      .fromTo('.shine', { xPercent: -80 }, { xPercent: 80, duration: 1.5, ease: 'power2.inOut' }, 0.7)
      .set('.shine', { display: 'none' }, 2.25)
      .from('.dnum span', { yPercent: 105, duration: 1.2, ease: 'expo.out' }, 0.75);
    sequence(card, q('.dcrd [data-cv]').map((n) => { n.dataset.rv = n.dataset.cv; return n; }), 0.65, 0.13);

    gsap.from('.cd > span', { opacity: 0, y: 18, duration: 0.9, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.cd', start: 'top 92%', once: true } });

    // ---- Venue: the evening comes up out of the haze, then drifts as it passes.
    gsap.from('.court figure', { opacity: 0, scale: 1.06, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: '.court figure', start: 'top 85%', once: true } });
    gsap.fromTo('.court figure img', { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.court figure', start: 'top bottom', end: 'bottom top', scrub: true } });

    // ---- Close: the garden settles and the candles come up under the names.
    gsap.timeline({ scrollTrigger: { trigger: '.pf', start: 'top 65%', once: true } })
      .from('.pf .bg', { scale: 1.08, duration: 2.6, ease: 'power3.out' }, 0)
      .to('.pf .glow', { opacity: 0.85, duration: 2.4, ease: 'sine.inOut' }, 0.6);

    // candlelight breathes only while it is on screen
    q('.glow').forEach((g) => {
      const t = gsap.to(g, { scale: 1.06, transformOrigin: '50% 86%', duration: 3.2, ease: 'sine.inOut', repeat: -1, yoyo: true, paused: true });
      ScrollTrigger.create({ trigger: g.parentElement, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? t.play() : t.pause()) });
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, { scope: ref, dependencies: [play] });

  return (
    <div className="film" ref={ref}>
      <section className="ph" id="hero" aria-label="Block your calendar">
        <div className="frm" role="img" aria-label="An ivory marble arch with baby's breath, roses and candlelight" />
        <i className="glow" aria-hidden="true" />
        <i className="grn" aria-hidden="true" />
        <i className="fade" aria-hidden="true" />
        <div className="tx">
          <p className="cap">Please block your calendar</p>
          <p className="txt">for our wedding reception</p>
          <Rule />
          <h1 className="nm"><Names /></h1>
          <Rule />
          <p className="sub">01 February 2027</p>
          <p className="cap">Monday &middot; 8 PM</p>
          <Rule />
          <p className="sub">{R.venue}</p>
          <p className="cap">Zirakpur, Punjab</p>
        </div>
      </section>

      <section className="sec say" data-seq="">
        <p className="txt" data-rv="lines">With joy in our hearts</p>
        <Rule rv="rule" />
        <p className="stm" data-rv="lines">We are hosting a reception to celebrate our marriage, and the evening would not feel complete without you.</p>
      </section>

      <section className="sec dsec" id="date">
        <div className="hd" data-seq=""><h2 className="title" data-rv="capitals">Save the evening</h2><Rule rv="rule" /><p className="txt" data-rv="lines">Monday, the first of February</p></div>
        <div className="dstage">
          <div className="dcrd">
            <i className="shine" aria-hidden="true" />
            <div className="vig"><img src="art/rx-table2.webp" alt="A candlelit reception table with roses on a marble palace terrace" loading="lazy" /></div>
            <p className="cap day" data-cv="capitals">Monday</p>
            <p className="dnum" aria-label="1"><span>1</span></p>
            <p className="sub" data-cv="capitals">February 2027</p>
            <p className="cap at" data-cv="capitals">The reception &middot; 8 PM</p>
            <Rule cv="rule" />
            <p className="sub" data-cv="capitals">{R.venue}</p>
            <p className="txt" data-cv="rise"><span>{R.address[0]}</span><span>{R.address[1]}</span></p>
          </div>
        </div>
        {left ? (
          <div className="cd" role="timer" aria-label={`${left.d} days, ${left.h} hours and ${left.m} minutes to the reception`}>
            {[['d', 'days'], ['h', 'hours'], ['m', 'minutes'], ['s', 'seconds']].map(([k, w]) => (
              <span key={k} aria-hidden="true"><b key={k === 's' ? left.s : undefined} className={k === 's' ? 'tick' : undefined}>{k === 'd' ? left.d : two(left[k])}</b><small>{w}</small></span>
            ))}
          </div>
        ) : <p className="txt left">Thank you for celebrating with us</p>}
        <div className="cal" data-seq="">
          <a className="btn fill" data-rv="rise" href={R.calendarUrl} target="_blank" rel="noopener" aria-label="Add to Google Calendar (opens a new tab)">Add to Google Calendar</a>
          <a className="lnk" data-rv="rise" href={icsHref} download="Prabhsimran-Aarzoo-reception.ics">or add to Apple Calendar, Outlook and others</a>
        </div>
      </section>

      <section className="sec court">
        <div className="hd" data-seq=""><h2 className="title" data-rv="capitals">The venue</h2><Rule rv="rule" /><p className="txt" data-rv="lines">Where we will celebrate</p></div>
        <figure><img src="art/rx-venue.webp" alt="A resort lawn at dusk with a draped pavilion and fairy lights" loading="lazy" /></figure>
        <div data-seq="">
          <h3 className="sub" data-rv="capitals">{R.venue}</h3>
          <p className="txt" data-rv="lines"><span>{R.address[0]}</span><span>{R.address[1]}</span></p>
          <a className="btn" data-rv="rise" href={R.maps} target="_blank" rel="noopener" aria-label="Get directions to AKM Resorts in Google Maps (opens a new tab)">Get directions</a>
        </div>
      </section>

      <Rsvp />

      <footer className="pf" id="fin">
        <div className="bg" aria-hidden="true" />
        <i className="glow" aria-hidden="true" />
        <div className="tx" data-seq="">
          <p className="cap" data-rv="capitals">With love</p>
          <p className="nm" data-rv="rise"><Names /></p>
          <p className="txt fam" data-rv="lines">and the Singh &amp; Garg families</p>
          <Rule rv="rule" />
          <p className="txt" data-rv="lines">Thank you for keeping the evening for us.</p>
          <p className="cap ft" data-rv="capitals">Formal invitation to follow</p>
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
      <Music show={phase === 'open'} />
    </>
  );
}
