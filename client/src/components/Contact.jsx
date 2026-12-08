import { useState } from 'react';
import { sendMessage } from '../api.js';

const TOPICS = [
  { value: 'general', label: 'General question' },
  { value: 'greater-blessing', label: 'Greater Blessings Program' },
  { value: 'volunteer', label: 'Volunteering' },
  { value: 'donate', label: 'Donating' },
  { value: 'reuse-store', label: 'ReUse Store' },
];

const EMPTY = { name: '', email: '', phone: '', topic: 'general', message: '', website: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errors, setErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState('');

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setErrors({});
    try {
      await sendMessage(form);
      setStatus('sent');
      setForm(EMPTY);
    } catch (err) {
      setErrors(err.fields || {});
      setErrorMsg(err.message);
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="section section--raised">
      <div className="container split">
        <div className="reveal">
          <p className="eyebrow">Contact</p>
          <h2>Let’s talk about your home.</h2>
          <p className="lead">
            Have a question about the Greater Blessings Program, volunteering, or donating to the
            ReUse Store? Send us a note and someone from our team will get back to you.
          </p>
          <p className="muted">West Branch, Michigan · Serving Gladwin &amp; Ogemaw counties</p>
        </div>

        <form className="form reveal" onSubmit={onSubmit} noValidate>
          {status === 'sent' ? (
            <div className="form-done" role="status">
              <h3>Thank you!</h3>
              <p>Your message is on its way. We’ll be in touch soon.</p>
              <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>
                Send another message
              </button>
            </div>
          ) : (
            <>
              <div className="form-row">
                <Field label="Name" name="name" value={form.name} onChange={update} error={errors.name} required autoComplete="name" />
                <Field label="Email" name="email" type="email" value={form.email} onChange={update} error={errors.email} required autoComplete="email" />
              </div>
              <div className="form-row">
                <Field label="Phone (optional)" name="phone" type="tel" value={form.phone} onChange={update} error={errors.phone} autoComplete="tel" />
                <label className="field">
                  <span>Topic</span>
                  <select name="topic" value={form.topic} onChange={update}>
                    {TOPICS.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className={`field${errors.message ? ' has-error' : ''}`}>
                <span>Message</span>
                <textarea name="message" rows="5" value={form.message} onChange={update} required aria-invalid={!!errors.message} />
                {errors.message && <small className="field-error">{errors.message}</small>}
              </label>
              {/* Honeypot: hidden from people, catches bots */}
              <input type="text" name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              {status === 'error' && !Object.keys(errors).length && (
                <p className="form-error" role="alert">{errorMsg}</p>
              )}
              <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, error, ...props }) {
  return (
    <label className={`field${error ? ' has-error' : ''}`}>
      <span>{label}</span>
      <input {...props} aria-invalid={!!error} />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}
