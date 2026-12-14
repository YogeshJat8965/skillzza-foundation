import { useEffect, useId, useRef, useState } from 'react';
import { PiCheckBold, PiXBold } from 'react-icons/pi';
import { footer } from '../../data/content';
import { enquiry, formStatus, scholarship, topicFor } from '../../data/forms';
import { sendForm } from '../../lib/emailjs';
import { startScroll, stopScroll } from '../../lib/scroll';
import Petals from '../brand/Petals';
import { Eyebrow } from '../ui/primitives';
import './forms.css';

function Field({ label, hint, children, wide }) {
  const id = useId();
  return (
    <div className={`fm-field ${wide ? 'fm-wide' : ''}`}>
      <label htmlFor={id} className="fm-label">
        {label}
      </label>
      {children(id)}
      {hint && <p className="fm-hint">{hint}</p>}
    </div>
  );
}

// Chips that behave as one radio group.
function Choices({ name, legend, options, value, onChange, wide = true }) {
  return (
    <fieldset className={`fm-field fm-choices ${wide ? 'fm-wide' : ''}`}>
      <legend className="fm-label">{legend}</legend>
      <div className="fm-chips">
        {options.map((option) => {
          const id = option.id ?? option;
          return (
            <label key={id} className={`fm-chip ${option.accent ? `accent-${option.accent}` : ''}`}>
              <input
                type="radio"
                name={name}
                value={id}
                checked={value === id}
                onChange={() => onChange(id)}
                required
              />
              <span>{option.label ?? option}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function EnquiryFields({ topic, setTopic }) {
  const f = enquiry.fields;
  return (
    <>
      <Choices name="topic" legend={enquiry.topicLabel} options={enquiry.topics} value={topic} onChange={setTopic} />
      <Field label={f.name}>{(id) => <input id={id} name="name" autoComplete="name" required />}</Field>
      <Field label={f.email}>{(id) => <input id={id} name="email" type="email" autoComplete="email" required />}</Field>
      <Field label={f.phone}>{(id) => <input id={id} name="phone" type="tel" autoComplete="tel" />}</Field>
      <Field label={f.organisation}>{(id) => <input id={id} name="organisation" autoComplete="organization" />}</Field>
      <Field label={f.message} hint={f.messageHint} wide>
        {(id) => <textarea id={id} name="message" rows={4} required />}
      </Field>
    </>
  );
}

function ScholarshipFields({ exam, setExam }) {
  const f = scholarship.fields;
  return (
    <>
      <Choices name="exam" legend={f.exam} options={f.exams} value={exam} onChange={setExam} />
      <Field label={f.name}>{(id) => <input id={id} name="name" autoComplete="name" required />}</Field>
      <Field label={f.phone}>{(id) => <input id={id} name="phone" type="tel" autoComplete="tel" required />}</Field>
      <Field label={f.email}>{(id) => <input id={id} name="email" type="email" autoComplete="email" required />}</Field>
      <Field label={f.stage}>
        {(id) => (
          <select id={id} name="stage" required defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {f.stages.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        )}
      </Field>
      <Field label={f.state}>{(id) => <input id={id} name="state" autoComplete="address-level1" required />}</Field>
      <Field label={f.income}>
        {(id) => (
          <select id={id} name="income" required defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {f.incomes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        )}
      </Field>
      <Field label={f.message} wide>
        {(id) => <textarea id={id} name="message" rows={3} />}
      </Field>
    </>
  );
}

// One dialog for the site's two forms, opened by links to #enquire / #apply-scholarship
// (see useGlobalInteractions) or openForm(). Submissions go to ma'am's inbox via EmailJS.
export default function FormModal() {
  const ref = useRef(null);
  const [form, setForm] = useState(null); // 'enquiry' | 'scholarship' | null (never opened yet)
  const [opens, setOpens] = useState(0); // bumped on every open request
  const [topic, setTopic] = useState('general');
  const [exam, setExam] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [sentTo, setSentTo] = useState({ name: '', email: '' });
  const titleId = useId();

  useEffect(() => {
    const onOpen = (e) => {
      setForm(e.detail.form);
      setTopic(topicFor(e.detail.topic));
      setExam('');
      setStatus('idle');
      setOpens((n) => n + 1);
    };
    window.addEventListener('skz:form', onOpen);
    return () => window.removeEventListener('skz:form', onOpen);
  }, []);

  // Open on every request. Closing leaves the last form in place (hidden by the closed dialog),
  // so a late "close" event can never cancel a form opened straight after.
  useEffect(() => {
    const dialog = ref.current;
    if (!opens || dialog.open) return;
    dialog.showModal();
    stopScroll();
  }, [opens]);

  const close = () => ref.current?.close();
  const onClose = () => startScroll();

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data.website) return setStatus('sent'); // honeypot: bots fill it, people never see it
    const name = data.name.trim();
    setSentTo({ name: name.split(' ')[0], email: data.email });
    setStatus('sending');
    try {
      if (form === 'scholarship') {
        const f = scholarship.fields;
        await sendForm({
          form: 'Scholarship application',
          subject: `Scholarship application: ${name} (${data.exam})`,
          name,
          email: data.email,
          phone: data.phone,
          fields: [
            [f.name, name],
            [f.exam, data.exam],
            [f.stage, data.stage],
            [f.state, data.state],
            [f.income, data.income],
            [f.phone, data.phone],
            [f.email, data.email],
            ['Note', data.message],
          ],
        });
      } else {
        const topicLabel = enquiry.topics.find((t) => t.id === data.topic)?.label;
        await sendForm({
          form: 'Enquiry',
          subject: `${topicLabel}: ${name}${data.organisation ? `, ${data.organisation}` : ''}`,
          name,
          email: data.email,
          phone: data.phone,
          fields: [
            ['About', topicLabel],
            ['Name', name],
            ['Organisation', data.organisation],
            ['Email', data.email],
            ['Phone', data.phone],
            ['Message', data.message],
          ],
        });
      }
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('failed');
    }
  };

  const copy = form === 'scholarship' ? scholarship : { ...enquiry, ...enquiry.headings[topic] };
  const accent = form === 'scholarship' ? 'violet' : (enquiry.topics.find((t) => t.id === topic)?.accent ?? 'navy');

  return (
    <dialog
      ref={ref}
      className={`fm accent-${accent}`}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && close()}
      data-lenis-prevent
    >
      {form && (
        <div className="fm-panel" key={opens}>
          <Petals className="fm-petals" />
          <button type="button" className="fm-close" onClick={close} aria-label={formStatus.closeLabel}>
            <PiXBold aria-hidden="true" />
          </button>

          {status === 'sent' ? (
            <div className="fm-done" role="status">
              <span className="fm-done-mark" aria-hidden="true">
                <svg viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="34" pathLength="1" />
                </svg>
                <PiCheckBold />
              </span>
              <h2 id={titleId} className="fm-title">
                {formStatus.sentTitle(sentTo.name)}
              </h2>
              <p className="fm-intro">
                {form === 'scholarship' ? formStatus.sentScholarship(sentTo.email) : formStatus.sentBody(sentTo.email)}
              </p>
              <button type="button" className="btn btn-primary" onClick={close} data-burst>
                {formStatus.close}
              </button>
            </div>
          ) : (
            <>
              <header className="fm-head">
                <Eyebrow accent={accent}>{copy.eyebrow}</Eyebrow>
                <h2 id={titleId} className="fm-title">
                  {copy.title}
                </h2>
                <p className="fm-intro">{copy.intro}</p>
              </header>
              <form className="fm-grid" onSubmit={onSubmit}>
                {form === 'scholarship' ? (
                  <ScholarshipFields exam={exam} setExam={setExam} />
                ) : (
                  <EnquiryFields topic={topic} setTopic={setTopic} />
                )}
                <input className="fm-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {status === 'failed' && (
                  <p className="fm-error fm-wide" role="alert">
                    {formStatus.failed(footer.email)}
                  </p>
                )}
                <div className="fm-actions fm-wide">
                  <button type="submit" className="btn btn-primary" disabled={status === 'sending'} data-burst>
                    {status === 'sending' ? formStatus.sending : copy.submit}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}
