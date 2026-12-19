'use client';
import { useRef, useState } from 'react';
import { profile } from '../../lib/data';
import { PageHead } from '../../components/ui';
import { sendMessage } from '../../lib/store';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', website: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // {type, text}
  const [sending, setSending] = useState(false);
  const lastSent = useRef(0);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) e.subject = 'Please add a subject.';
    if (form.message.trim().length < 20) e.message = 'Please write at least 20 characters so I can help properly.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  async function submitAdmin(ev) {
    ev.preventDefault();
    if (form.website) return; // honeypot
    if (!validate()) { setStatus({ type: 'error', text: 'Please fix the highlighted fields and try again.' }); return; }
    if (Date.now() - lastSent.current < 30000) { setStatus({ type: 'error', text: 'Please wait a few seconds before sending another message.' }); return; }
    setSending(true);
    try {
      await sendMessage({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), subject: form.subject.trim(), message: form.message.trim() });
      lastSent.current = Date.now();
      setStatus({ type: 'ok', text: 'Message sent — it is in my inbox. I usually reply within a day or two.' });
      setForm({ name: '', email: '', phone: '', subject: '', message: '', website: '' });
    } catch {
      setStatus({ type: 'error', text: 'Something went wrong sending your message. Please try again.' });
    } finally { setSending(false); }
  }
  function submitWhatsApp() {
    if (!validate()) { setStatus({ type: 'error', text: 'Please fix the highlighted fields first.' }); return; }
    if (!profile.whatsapp) { setStatus({ type: 'error', text: 'Could not open WhatsApp — please use Send Message instead.' }); return; }
    const text = encodeURIComponent(`Hi Om, I'm ${form.name}.\nSubject: ${form.subject}\n${form.message}`);
    window.open(`https://wa.me/${profile.whatsapp}?text=${text}`, '_blank');
  }
  const field = (key, label, props = {}) => (
    <div className="field">
      <label htmlFor={key}>{label}</label>
      <input id={key} value={form[key]} onChange={set(key)} aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${key}-err` : undefined} className={errors[key] ? 'invalid' : ''} {...props} />
      {errors[key] && <p className="field-error" id={`${key}-err`}>{errors[key]}</p>}
    </div>
  );

  return (
    <>
      <PageHead eyebrow="08 / Contact — open channel" title="Contact"
        intro={`${profile.availability}. Send a message below — it lands directly in my admin inbox.`} />
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <div className="contact-grid">
          <div className="contact-ways">
            <div className="info-card"><p className="micro-label">Location</p><h3>{profile.location}</h3><p>{profile.availability}</p></div>
            {profile.socials.map((s) => (
              <a key={s.label} className="info-card" href={s.url} target="_blank" rel="noreferrer" style={{ display: 'block' }}>
                <p className="micro-label">{s.label}</p><h3>@{s.handle} ↗</h3>
              </a>
            ))}
            <a className="info-card" href={`mailto:${profile.email}`} style={{ display: 'block' }}><p className="micro-label">Email</p><h3 style={{fontSize:19}}>{profile.email}</h3></a>
            <a className="info-card" href={`mailto:${profile.emailAlt}`} style={{ display: 'block' }}><p className="micro-label">University email</p><h3 style={{fontSize:19}}>{profile.emailAlt}</h3></a>
            <a className="info-card" href={`tel:${profile.phone.replace(/\s/g, '')}`} style={{ display: 'block' }}><p className="micro-label">Phone / WhatsApp</p><h3>{profile.phone}</h3></a>
          </div>
          <form className="form-card" onSubmit={submitAdmin} noValidate>
            <h2 style={{ marginTop: 0, fontSize: 26 }}>Send a message</h2>
            {status && <div className={`form-banner form-banner-${status.type}`} role="status">{status.text}</div>}
            {field('name', 'Name *', { placeholder: 'Your name', autoComplete: 'name' })}
            {field('email', 'Email *', { placeholder: 'you@example.com', type: 'email', autoComplete: 'email' })}
            {field('phone', 'Phone (optional)', { placeholder: '+91 …', type: 'tel', autoComplete: 'tel' })}
            {field('subject', 'Subject *', { placeholder: 'Internship / project / collaboration…' })}
            <div className="field">
              <label htmlFor="message">Message *</label>
              <textarea id="message" rows={6} value={form.message} onChange={set('message')}
                aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-err' : undefined}
                className={errors.message ? 'invalid' : ''} placeholder="Tell me about the role, project or idea…" />
              {errors.message && <p className="field-error" id="message-err">{errors.message}</p>}
            </div>
            <input className="honeypot" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} aria-hidden="true" />
            <div className="cta-row" style={{ justifyContent: 'flex-start' }}>
              <button type="submit" className="btn btn-black" disabled={sending}>{sending ? 'Sending…' : 'Send Message'}</button>
              <button type="button" className="btn btn-whatsapp" onClick={submitWhatsApp}>Send via WhatsApp</button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
