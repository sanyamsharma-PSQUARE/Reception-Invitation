import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, RM } from '../lib/gsap.js';
import { RECEPTION as R } from '../data/content.js';
import { Medallion, Border } from './motifs.jsx';

const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function timeLeft() {
  const m = Math.floor((Date.parse(R.at) - Date.now()) / 60000);
  if (m <= 0) return m > -6 * 60 ? 'Tonight is the night' : 'Thank you for celebrating with us';
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60);
  return d > 0 ? `${plural(d, 'day')} and ${plural(h, 'hour')} to go` : `${plural(h, 'hour')} to go`;
}

// A short length of running stitch that joins one part of the card to the
// next. It is sewn downward as it passes through the screen.
const Thread = () => <div className="thr" aria-hidden="true"><i /><b /></div>;

export default function App() {
  const ref = useRef(null);
  const [left, setLeft] = useState(timeLeft);
  useEffect(() => { const id = setInterval(() => setLeft(timeLeft()), 30000); return () => clearInterval(id); }, []);

  useGSAP(() => {
    const el = ref.current;
    if (RM) { el.classList.add('done'); return; }
    // Opening: the medallion is sewn line by line, then the words settle in.
    const tl = gsap.timeline({ delay: 0.35 });
    tl.fromTo('#top .sew', { strokeDashoffset: 1, strokeDasharray: '1 1' }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.22, ease: 'power2.inOut' })
      .fromTo('#top .silk polygon', { scale: 0, transformOrigin: 'center', transformBox: 'fill-box' }, { scale: 1, duration: 0.5, stagger: 0.04, ease: 'back.out(2)' }, '-=0.7')
      .fromTo('#top .bd', { clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)', duration: 1.4, ease: 'power3.inOut' }, 0.2)
      .fromTo('#top .tx > *', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out' }, '-=0.9');

    // Each thread is sewn as it crosses the screen, tied to the scroll so it
    // follows the reader's hand; it is one transform, cheap on any phone.
    gsap.utils.toArray('.thr', el).forEach((t) => {
      gsap.fromTo(t.querySelector('i'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: t, start: 'top 88%', end: 'bottom 52%', scrub: 0.4 } });
      gsap.fromTo(t.querySelector('b'), { scale: 0, rotate: 45 }, { scale: 1, rotate: 45, ease: 'back.out(2)', scrollTrigger: { trigger: t, start: 'bottom 56%', toggleActions: 'play none none reverse' }, duration: 0.4 });
    });
    // Words arrive once, as their part of the card comes into view.
    gsap.utils.toArray('.rv', el).forEach((s) => {
      const items = s.querySelectorAll(':scope > *');
      gsap.fromTo(items, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 82%', once: true } });
    });
    gsap.fromTo('#end .sew', { strokeDashoffset: 1, strokeDasharray: '1 1' }, { strokeDashoffset: 0, duration: 1, stagger: 0.18, ease: 'power2.inOut', scrollTrigger: { trigger: '#end', start: 'top 60%', once: true } });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, { scope: ref });

  return (
    <main id="app" ref={ref}>
      <section id="top" className="pg top" aria-label="Block your calendar">
        <Border id="t" />
        <div className="tx">
          <Medallion id="a" />
          <p className="lab">Please block your calendar</p>
          <h1 className="nm"><span>Prabhsimran</span><span className="amp">&amp;</span><span>Aarzoo</span></h1>
          <p className="for">for our wedding reception</p>
        </div>
        <Border id="b" flip />
      </section>

      <Thread />
      <section className="pg say rv" aria-label="An invitation">
        <p>We are hosting a reception to celebrate our marriage, and the evening would not feel complete without you.</p>
      </section>
      <Thread />

      <section className="date" aria-label="Monday, 1 February 2027 at 8 pm">
        <div className="cloth" role="img" aria-label="Golden silk phulkari embroidery on deep red cloth" />
        <div className="tx rv">
          <p className="day">Monday</p>
          <p className="num" aria-label="1 February 2027">1</p>
          <p className="mo">February 2027</p>
          <i className="dash" aria-hidden="true" />
          <p className="tm">8 pm</p>
          <p className="what">The reception</p>
          <p className="left">{left}</p>
          <a className="btn ivory" href={R.calendarUrl} target="_blank" rel="noopener">Add to calendar</a>
        </div>
      </section>

      <Thread />
      <section className="pg venue rv" aria-label="The venue">
        <p className="lab">The venue</p>
        <h2 className="vn">{R.venue}</h2>
        <p className="ad">{R.address[0]}<br />{R.address[1]}</p>
        <a className="btn" href={R.maps} target="_blank" rel="noopener">Directions</a>
      </section>
      <Thread />

      <footer id="end" className="pg end">
        <div className="tx">
          <Medallion id="z" className="sm" />
          <p className="sign">With love</p>
          <p className="nm2"><span>Prabhsimran</span><span className="amp">&amp;</span><span>Aarzoo</span></p>
          <p className="fam">and the Singh &amp; Garg families</p>
          <p className="lab">Formal invitation to follow</p>
        </div>
        <Border id="e" flip />
      </footer>
    </main>
  );
}
