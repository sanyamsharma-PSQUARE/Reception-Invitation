import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '../lib/gsap.js';
import { RECEPTION as R } from '../data/content.js';

const KEY = 'pa-reception-rsvp-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } };

/* RSVP for the reception. Replies go to a Google Sheet through an Apps Script
   web app (docs/RSVP-SETUP.md). The thank-you appears only after the sheet
   answers that the reply was saved; anything else shows an error and keeps
   what the guest typed. Hidden entirely until R.rsvpEndpoint is set. */
export default function Rsvp() {
  const [done, setDone] = useState(load);
  const [name, setName] = useState('');
  const [att, setAtt] = useState('');           // nothing is chosen for the guest
  const [guests, setGuests] = useState(0);
  const [diet, setDiet] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState({});
  const [state, setState] = useState('idle');   // idle | sending | failed
  const nameRef = useRef(null);
  useEffect(() => { ScrollTrigger.refresh(); }, [att, done, state]);

  if (!R.rsvpEndpoint) return null;

  async function submit(e) {
    e.preventDefault();
    const bad = {};
    if (!name.trim()) bad.name = 'Please enter your name.';
    if (!att) bad.att = 'Please choose whether you can join us.';
    setErr(bad);
    if (bad.name) { nameRef.current?.focus(); return; }
    if (bad.att) return;
    const reply = { name: name.trim(), attending: att === 'yes' ? 'Accepts' : 'Declines', guests: att === 'yes' ? guests : 0, dietary: att === 'yes' ? diet.trim() : '', message: msg.trim(), at: new Date().toISOString() };
    setState('sending');
    try {
      const res = await fetch(R.rsvpEndpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(reply) });
      const out = await res.json();
      if (!res.ok || !out || out.ok !== true) throw new Error('not saved');
      try { localStorage.setItem(KEY, JSON.stringify(reply)); } catch { /* private mode */ }
      setState('idle'); setDone(reply);
    } catch {
      setState('failed');
    }
  }

  return (
    <section className="sec rsv" id="rsvp" aria-labelledby="rsvp-h">
      <div className="hd"><h2 className="title" id="rsvp-h">Will you join us?</h2><p className="txt">Let us know by replying here</p></div>
      {done ? (
        <div className="rthx" role="status">
          <p className="rthx-h">Thank you, {done.name.split(' ')[0]}</p>
          <p>{done.attending === 'Accepts' ? 'We have your reply and look forward to celebrating with you.' : 'We have your reply. You will be missed, and we thank you for letting us know.'}</p>
          <button type="button" className="lnk" onClick={() => { try { localStorage.removeItem(KEY); } catch { /* */ } setDone(null); }}>Change my reply</button>
        </div>
      ) : (
        <form className="rform" noValidate onSubmit={submit}>
          <div className={`fld${err.name ? ' bad' : ''}`}>
            <label htmlFor="rs-name">Your name</label>
            <input id="rs-name" ref={nameRef} type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!err.name} aria-describedby={err.name ? 'rs-name-e' : undefined} />
            {err.name && <p className="er" id="rs-name-e">{err.name}</p>}
          </div>
          <fieldset className={`fld${err.att ? ' bad' : ''}`} aria-describedby={err.att ? 'rs-att-e' : undefined}>
            <legend>Will you attend?</legend>
            <div className="seg">
              <label><input type="radio" name="att" value="yes" checked={att === 'yes'} onChange={() => setAtt('yes')} /><span>Joyfully accepts</span></label>
              <label><input type="radio" name="att" value="no" checked={att === 'no'} onChange={() => setAtt('no')} /><span>Regretfully declines</span></label>
            </div>
            {err.att && <p className="er" id="rs-att-e">{err.att}</p>}
          </fieldset>
          {att === 'yes' && (
            <div className="fld">
              <span className="lbl" id="rs-g">Accompanying guests</span>
              <div className="step" role="group" aria-labelledby="rs-g">
                <button type="button" onClick={() => setGuests((g) => Math.max(0, g - 1))} disabled={guests === 0} aria-label="One fewer guest">−</button>
                <output aria-live="polite">{guests}</output>
                <button type="button" onClick={() => setGuests((g) => Math.min(R.maxGuests, g + 1))} disabled={guests === R.maxGuests} aria-label="One more guest">+</button>
              </div>
            </div>
          )}
          {att === 'yes' && (
            <div className="fld">
              <label htmlFor="rs-diet">Dietary requirements <span className="opt">(optional)</span></label>
              <input id="rs-diet" type="text" value={diet} onChange={(e) => setDiet(e.target.value)} />
            </div>
          )}
          <div className="fld">
            <label htmlFor="rs-msg">A message for the couple <span className="opt">(optional)</span></label>
            <textarea id="rs-msg" rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} />
          </div>
          {state === 'failed' && <p className="er send" role="alert">Your reply could not be saved. Please check your connection and send it again.</p>}
          <button className="btn fill" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send reply'}</button>
        </form>
      )}
    </section>
  );
}
