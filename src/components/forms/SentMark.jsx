import { PiCheckBold } from 'react-icons/pi';

// The tick drawn in a circle when a form has been sent.
export default function SentMark() {
  return (
    <span className="fm-done-mark" aria-hidden="true">
      <svg viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="34" pathLength="1" />
      </svg>
      <PiCheckBold />
    </span>
  );
}
