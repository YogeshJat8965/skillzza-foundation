import { PiClockDuotone, PiEnvelopeSimpleDuotone, PiMapPinDuotone } from 'react-icons/pi';
import { logoFullDark } from '../brand/logos';
import { footer } from '../../data/content';
import { resolveProgrammeLink } from '../../data/programmes';
import { ArrowText } from '../ui/primitives';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container-x">
        <div className="footer-grid">
          <div className="footer-brand">
            <img {...logoFullDark} sizes="260px" alt="" loading="lazy" className="footer-logo" />
            <p className="footer-name">{footer.name}</p>
            <p className="footer-tagline">{footer.tagline}</p>
          </div>

          <address id="contact" className="footer-contact" tabIndex={-1}>
            <p>
              <PiMapPinDuotone aria-hidden="true" />
              <span>
                {footer.address}
                <br />
                {footer.registered}
              </span>
            </p>
            <p>
              <PiEnvelopeSimpleDuotone aria-hidden="true" />
              <span>
                <span className="footer-nowrap">{footer.email}</span> ·{' '}
                <span className="footer-nowrap">{footer.phone}</span>
              </span>
            </p>
            <p>
              <PiClockDuotone aria-hidden="true" />
              <span>{footer.hours}</span>
            </p>
          </address>

          {footer.columns.map((column) => (
            <nav
              key={column.title}
              className={`footer-col ${column.links.length > 6 ? 'footer-col-split' : ''}`}
              aria-labelledby={`footer-${column.title}`}
            >
              <p id={`footer-${column.title}`} className="footer-col-title">
                {column.title}
              </p>
              <ul>
                {column.links.map(resolveProgrammeLink).map((link) => (
                  <li key={link.label}>
                    <a href={link.href} data-focus={link.focus} className="footer-link">
                      <ArrowText>{link.label}</ArrowText>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
