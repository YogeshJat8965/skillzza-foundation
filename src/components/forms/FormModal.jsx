import { useEffect, useId, useRef, useState } from 'react';
import { PiXBold } from 'react-icons/pi';
import { footer } from '../../data/content';
import { formStatus, scholarship } from '../../data/forms';
import { sendForm } from '../../lib/emailjs';
import { startScroll, stopScroll } from '../../lib/scroll';
import Petals from '../brand/Petals';
import { Eyebrow } from '../ui/primitives';
import Field from './Field';
import SentMark from './SentMark';
import './forms.css';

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

// The scholarship application, in a dialog opened by links to #apply-scholarship (see
// useGlobalInteractions) or openForm(). It goes to ma'am's inbox via EmailJS. Contact and
// enquiry have pages of their own (src/pages/contact).
export default function FormModal() {
  const ref = useRef(null);
  const [form, setForm] = useState(null); // 'scholarship' | null (never opened yet)
  const [opens, setOpens] = useState(0); // bumped on every open request
  const [exam, setExam] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [sentTo, setSentTo] = useState({ name: '', email: '' });
  const titleId = useId();

  useEffect(() => {
    const onOpen = (e) => {
      setForm(e.detail.form);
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
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('failed');
    }
  };

  const copy = scholarship;
  const accent = 'violet';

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
              <SentMark />
              <h2 id={titleId} className="fm-title">
                {formStatus.sentTitle(sentTo.name)}
              </h2>
              <p className="fm-intro">{formStatus.sentScholarship(sentTo.email)}</p>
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
                <ScholarshipFields exam={exam} setExam={setExam} />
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
