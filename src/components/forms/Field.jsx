import { useId } from 'react';

// A labelled form field. children gets the input's id: {(id) => <input id={id} … />}
export default function Field({ label, hint, children, wide }) {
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
