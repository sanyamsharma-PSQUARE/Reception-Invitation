import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, RM } from '../lib/gsap.js';
import { RECEPTION as R } from '../data/content.js';

const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function timeLeft() {
  const m = Math.floor((Date.parse(R.at) - Date.now()) / 60000);
  if (m <= 0) return m > -6 * 60 ? 'Tonight is the night' : 'Thank you for celebrating with us';
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60);
  return d > 0 ? `${plural(d, 'day')} and ${plural(h, 'hour')} to go` : `${plural(h, 'hour')} to go`;
}

// The foil catches the light once: a soft highlight passes across the gold.
const SHEEN_FROM = '-160% 0, 50% 50%';
const SHEEN_TO = '260% 0, 50% 50%';

export default function App() {
  const ref = useRef(null);
  const [left, setLeft] = useState(timeLeft);
  useEffect(() => { const id = setInterval(() => setLeft(timeLeft()), 30000); return () => clearInterval(id); }, []);

  useGSAP(() => {
    const el = ref.current;
    if (RM) { el.classList.add('still'); return; }
    // Opening: the hairline frame draws outward from its centre, the monogram
    // is pressed in foil, then the words settle.
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo('#top .frame', { scaleX: 0.6, scaleY: 0.92, autoAlpha: 0 }, { scaleX: 1, scaleY: 1, autoAlpha: 1, duration: 1.6, ease: 'power3.out' })
      .fromTo('#top .mono', { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, 0.25)
      .fromTo('#top .mono .foil', { backgroundPosition: SHEEN_FROM }, { backgroundPosition: SHEEN_TO, duration: 2.2, ease: 'power2.inOut' }, 0.6)
      .fromTo('#top .rv > *', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'power3.out' }, 0.9);

    gsap.utils.toArray('.in', el).forEach((s) => {
      gsap.fromTo(s.querySelectorAll(':scope > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 84%', once: true } });
    });
    gsap.fromTo('.arch', { clipPath: 'inset(8% 8% 8% 8% round 999px 999px 0 0)', autoAlpha: 0 }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0 0)', autoAlpha: 1, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: '.arch', start: 'top 85%', once: true } });
    gsap.fromTo('.date .num', { backgroundPosition: SHEEN_FROM }, { backgroundPosition: SHEEN_TO, duration: 2.4, ease: 'power2.inOut', scrollTrigger: { trigger: '.date .num', start: 'top 80%', once: true } });
    gsap.fromTo('#end .frame', { scaleX: 0.6, scaleY: 0.92, autoAlpha: 0 }, { scaleX: 1, scaleY: 1, autoAlpha: 1, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: '#end', start: 'top 55%', once: true } });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, { scope: ref });

  return (
    <main id="app" ref={ref}>
      <section id="top" className="fold" aria-label="Block your calendar">
        <i className="frame" aria-hidden="true" />
        <div className="inner">
          <p className="mono" aria-hidden="true"><span className="foil">P</span><i /><span className="foil">A</span></p>
          <div className="rv">
            <p className="lab">Please block your calendar</p>
            <h1 className="nm">Prabhsimran <span className="amp">&amp;</span> Aarzoo</h1>
            <p className="for">for our wedding reception</p>
          </div>
        </div>
        <p className="foot rv"><span>Monday, 1 February 2027</span></p>
      </section>

      <section className="say in" aria-label="An invitation">
        <i className="hair" aria-hidden="true" />
        <p>We are hosting a reception to celebrate our marriage, and the evening would not feel complete without you.</p>
      </section>

      <section className="date" aria-label="Monday, 1 February 2027 at 8 pm">
        <div className="archw"><div className="arch" role="img" aria-label="A marble palace corridor of arches lit by lanterns at dusk" /></div>
        <div className="in">
          <p className="day">Monday</p>
          <p className="num" aria-label="1 February 2027">1</p>
          <p className="mo">February 2027</p>
          <i className="hair" aria-hidden="true" />
          <p className="tm">8 pm</p>
          <p className="lab">The reception</p>
          <p className="left">{left}</p>
          <a className="btn fill" href={R.calendarUrl} target="_blank" rel="noopener">Add to calendar</a>
        </div>
      </section>

      <section className="venue in" aria-label="The venue">
        <p className="lab">The venue</p>
        <h2 className="vn">{R.venue}</h2>
        <p className="ad">{R.address[0]}<br />{R.address[1]}</p>
        <a className="btn" href={R.maps} target="_blank" rel="noopener">Directions</a>
      </section>

      <footer id="end" className="fold end">
        <i className="frame" aria-hidden="true" />
        <div className="inner in">
          <p className="mono sm" aria-hidden="true"><span className="foil">P</span><i /><span className="foil">A</span></p>
          <p className="sign">With love</p>
          <p className="nm2">Prabhsimran <span className="amp">&amp;</span> Aarzoo</p>
          <p className="fam">and the Singh &amp; Garg families</p>
          <p className="lab">Formal invitation to follow</p>
        </div>
        <div className="mogra" role="img" aria-label="Strands of white jasmine on ivory paper" />
      </footer>
    </main>
  );
}
