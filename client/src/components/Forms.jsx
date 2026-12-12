import { useState } from 'react';
import { sendMessage } from '../api.js';
import { PageHead } from './ui.jsx';

const FORMS = {
  contact: { topic: 'general', msg: 'Message', button: 'Send message', address: false },
  volunteer: { topic: 'volunteer', msg: 'How would you like to help, and when are you available?', button: 'Sign me up', address: false },
  apply: { topic: 'application', msg: 'What repairs does your home need?', button: 'Submit application', address: true },
  pickup: { topic: 'pickup', msg: 'What items are you donating?', button: 'Request pickup', address: true },
};
const EMPTY = { name: '', email: '', phone: '', address: '', topic: 'general', message: '', website: '' };

export default function ContactForm({ kind = 'contact' }) {
  const cfg = FORMS[kind];
  const [f, setF] = useState({ ...EMPTY, topic: cfg.topic });
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState('');
  const set = (e) => setF((x) => ({ ...x, [e.target.name]: e.target.value }));

  async function submit(e) {
    e.preventDefault(); setStatus('sending'); setErrors({});
    try { await sendMessage(f); setStatus('sent'); setF({ ...EMPTY, topic: cfg.topic }); }
    catch (err) { setErrors(err.fields || {}); setMsg(err.message); setStatus('error'); }
  }
  if (status === 'sent') return <div className="form form-done" role="status"><h3>Thank you!</h3><p>We’ve got it and will be in touch soon.</p></div>;
  const F = ({ label, name, type = 'text', ...p }) => (
    <label className={`field${errors[name] ? ' has-error' : ''}`}><span>{label}</span>
      <input name={name} type={type} value={f[name]} onChange={set} {...p} />{errors[name] && <small className="field-error">{errors[name]}</small>}</label>
  );
  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="form-row">{F({ label: 'Name', name: 'name', required: true, autoComplete: 'name' })}{F({ label: 'Email', name: 'email', type: 'email', required: true, autoComplete: 'email' })}</div>
      <div className="form-row">{F({ label: 'Phone (optional)', name: 'phone', type: 'tel', autoComplete: 'tel' })}
        {cfg.address && F({ label: 'Address', name: 'address', autoComplete: 'street-address' })}</div>
      <label className={`field${errors.message ? ' has-error' : ''}`}><span>{cfg.msg}</span>
        <textarea name="message" rows="5" value={f.message} onChange={set} required />{errors.message && <small className="field-error">{errors.message}</small>}</label>
      <input type="text" name="website" value={f.website} onChange={set} tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      {status === 'error' && !Object.keys(errors).length && <p className="form-error" role="alert">{msg}</p>}
      <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : cfg.button}</button>
    </form>
  );
}

const TITLES = {
  volunteer: ['Volunteer', 'Volunteer sign-up', 'Tell us a little about yourself and we’ll reach out about upcoming repair days and ReUse Store shifts.'],
  apply: ['Greater Blessings', 'Apply for help', 'Tell us about your home and the repairs you need. Repairs can cost up to $5,000 in materials and labor.'],
  pickup: ['Donate items', 'Request a donation pickup', 'Offering furniture, household goods or building supplies? Tell us what you have and where.'],
};
export function FormPage({ kind }) {
  const [k, t, l] = TITLES[kind];
  return (<><PageHead kicker={k} title={t}>{l}</PageHead><section className="section"><div className="container narrow"><ContactForm kind={kind} /></div></section></>);
}
