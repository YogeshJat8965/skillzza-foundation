import { useState } from 'react';
import { sendForm } from '../../lib/emailjs';

// Submit handling shared by the contact and enquiry pages. build(data, name) returns what
// sendForm() needs; the hook keeps the status (idle | sending | sent | failed) and who it was from.
export function useFormSend(build) {
  const [status, setStatus] = useState('idle');
  const [sentTo, setSentTo] = useState({ name: '', email: '' });

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data.website) return setStatus('sent'); // honeypot: bots fill it, people never see it
    const name = data.name.trim();
    setSentTo({ name: name.split(' ')[0], email: data.email });
    setStatus('sending');
    try {
      await sendForm(build(data, name));
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('failed');
    }
  };

  return { status, sentTo, onSubmit, reset: () => setStatus('idle') };
}
