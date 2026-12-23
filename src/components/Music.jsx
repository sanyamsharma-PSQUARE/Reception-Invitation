import { useEffect, useRef, useState } from 'react';
import { RECEPTION as R } from '../data/content.js';

const KEY = 'pa-reception-music';

/* An optional music control. It never plays by itself: the guest turns it on.
   Shown only when R.music points to a track the owner is licensed to use. */
export default function Music({ show }) {
  const audio = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => () => audio.current?.pause(), []);
  if (!R.music || !show) return null;

  const toggle = () => {
    if (!audio.current) { audio.current = new Audio(R.music); audio.current.loop = true; audio.current.volume = 0.5; }
    if (on) { audio.current.pause(); setOn(false); try { sessionStorage.setItem(KEY, '0'); } catch { /* */ } }
    else { audio.current.play().then(() => { setOn(true); try { sessionStorage.setItem(KEY, '1'); } catch { /* */ } }).catch(() => setOn(false)); }
  };
  return (
    <button className={`mus${on ? ' on' : ''}`} onClick={toggle} aria-pressed={on} aria-label={on ? 'Pause music' : 'Play music'}>
      <i /><i /><i />
    </button>
  );
}
