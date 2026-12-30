import { useLocation, useSearchParams } from 'react-router';
import Field from '../../components/forms/Field';
import { useFormSend } from '../../components/forms/useFormSend';
import { contact, enquiry, topicFor } from '../../data/forms';
import FormPage, { EmailDetail, PhoneDetail } from './FormPage';

// /enquiry - where every "partner with us / talk to us" button goes. The button's topic arrives
// as ?topic= (or router state) and is picked in the "Enquiry about" list.
export default function Enquiry() {
  const f = enquiry.fields;
  const [params] = useSearchParams();
  const { state } = useLocation();
  const topic = topicFor(params.get('topic') ?? state?.focus);
  const send = useFormSend((data, name) => {
    const about = enquiry.topics.find((t) => t.id === data.topic)?.label;
    return {
      form: 'Enquiry',
      subject: `${about}: ${name}${data.organisation ? `, ${data.organisation}` : ''}`,
      name,
      email: data.email,
      phone: data.phone,
      fields: [
        ['About', about],
        ['Name', name],
        ['Organisation', data.organisation],
        ['Email', data.email],
        ['Phone', data.phone],
        ['Enquiry', data.message],
      ],
    };
  });

  return (
    <FormPage
      copy={enquiry}
      accent="blue"
      send={send}
      aside={
        <div className="cf-details">
          <p className="cf-reach">{enquiry.reach}</p>
          <ul>
            <EmailDetail label={contact.details.email} />
            <PhoneDetail label={contact.details.phone} />
          </ul>
        </div>
      }
    >
      <Field label={enquiry.topicLabel} wide>
        {(id) => (
          // Re-created when a link brings a different topic, so the new one is picked.
          <select key={topic} id={id} name="topic" defaultValue={topic} required>
            {enquiry.topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label={f.name}>{(id) => <input id={id} name="name" autoComplete="name" required />}</Field>
      <Field label={f.organisation}>{(id) => <input id={id} name="organisation" autoComplete="organization" />}</Field>
      <Field label={f.email}>{(id) => <input id={id} name="email" type="email" autoComplete="email" required />}</Field>
      <Field label={f.phone}>{(id) => <input id={id} name="phone" type="tel" autoComplete="tel" required />}</Field>
      <Field label={f.message} wide>
        {(id) => <textarea id={id} name="message" rows={5} required />}
      </Field>
    </FormPage>
  );
}
