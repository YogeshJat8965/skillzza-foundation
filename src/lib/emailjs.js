// Sends a form to ma'am's inbox through EmailJS - no backend. One EmailJS template serves every
// form; it should use {{subject}}, {{form}}, {{name}}, {{email}}, {{phone}}, {{details}} and
// {{page}}, with {{email}} as Reply-To. Keys go in .env.local (see .env.example) and in Vercel.
const env = import.meta.env;
const config = {
  service: env.VITE_EMAILJS_SERVICE_ID,
  template: env.VITE_EMAILJS_TEMPLATE_ID,
  key: env.VITE_EMAILJS_PUBLIC_KEY,
};
export const emailConfigured = Boolean(config.service && config.template && config.key);

// Without keys, local and preview builds pretend to send (so demos work); the live site says so.
const fakeSend = !emailConfigured && env.VITE_VERCEL_ENV !== 'production';

// fields: [label, value] pairs, written out one per line in {{details}}.
export async function sendForm({ form, subject, name, email, phone = '', fields }) {
  const details = fields
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
  const params = { form, subject, name, email, phone, details, page: window.location.href };

  if (fakeSend) {
    console.info('[forms] EmailJS keys not set - not sent:', params);
    await new Promise((resolve) => setTimeout(resolve, 700));
    return;
  }
  if (!emailConfigured) throw new Error('EmailJS is not set up');

  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: config.service,
      template_id: config.template,
      user_id: config.key,
      template_params: params,
    }),
  });
  if (!res.ok) throw new Error(`EmailJS ${res.status}: ${await res.text()}`);
}
