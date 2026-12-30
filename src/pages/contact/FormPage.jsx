import { useEffect, useRef } from 'react';
import { PiEnvelopeSimpleDuotone, PiPhoneDuotone } from 'react-icons/pi';
import SentMark from '../../components/forms/SentMark';
import FloatingUI from '../../components/layout/FloatingUI';
import Footer from '../../components/layout/Footer';
import { Eyebrow } from '../../components/ui/primitives';
import { footer } from '../../data/content';
import { isPlaceholder } from '../../data/facts';
import { formStatus } from '../../data/forms';
import { usePage } from '../../hooks/usePage';
import '../../components/forms/forms.css';
import './contact.css';

// One line of contact details: an icon, a small label and the value (a link when it can be one).
export function Detail({ icon: Icon, label, value, href }) {
  return (
    <li className="cf-detail">
      <span className="cf-detail-icon" aria-hidden="true">
        <Icon />
      </span>
      <span>
        <span className="cf-detail-label">{label}</span>
        {href && !isPlaceholder(value) ? (
          <a href={href} className="cf-detail-value">
            {value}
          </a>
        ) : (
          <span className="cf-detail-value">{value}</span>
        )}
      </span>
    </li>
  );
}

export const EmailDetail = ({ label }) => (
  <Detail icon={PiEnvelopeSimpleDuotone} label={label} value={footer.email} href={`mailto:${footer.email}`} />
);
export const PhoneDetail = ({ label }) => (
  <Detail
    icon={PiPhoneDuotone}
    label={label}
    value={footer.phone}
    href={`tel:${footer.phone.replace(/[^\d+]/g, '')}`}
  />
);

// Frame of the contact and enquiry pages: a short heading with the contact details on one side,
// the form in a card on the other. Once sent, the card says thank you instead.
export default function FormPage({ copy, accent, aside, send, children }) {
  usePage(copy.meta);
  const { status, sentTo, onSubmit, reset } = send;
  const doneRef = useRef(null);

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus();
  }, [status]);

  return (
    <>
      <section id="top" className={`cf accent-${accent}`} aria-labelledby="page-title">
        <div className="container-x cf-grid">
          <div className="cf-copy">
            <Eyebrow accent={accent}>{copy.eyebrow}</Eyebrow>
            <h1 id="page-title" className="cf-title">
              {copy.title}
            </h1>
            <p className="cf-intro">{copy.intro}</p>
            {aside}
          </div>

          <div className="cf-card">
            {status === 'sent' ? (
              <div className="fm-done" role="status">
                <SentMark />
                <h2 ref={doneRef} tabIndex={-1} className="fm-title">
                  {formStatus.sentTitle(sentTo.name)}
                </h2>
                <p className="fm-intro">{formStatus.sentBody(sentTo.email)}</p>
                <button type="button" className="btn btn-outline" onClick={reset}>
                  {formStatus.again}
                </button>
              </div>
            ) : (
              <form className="fm-grid cf-form" onSubmit={onSubmit} aria-labelledby="page-title">
                {children}
                <input className="fm-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {status === 'failed' && (
                  <p className="fm-error fm-wide" role="alert">
                    {formStatus.failed(footer.email)}
                  </p>
                )}
                <div className="fm-actions fm-wide">
                  <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                    {status === 'sending' ? formStatus.sending : copy.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
      <Footer />
      <FloatingUI bar={false} />
    </>
  );
}
