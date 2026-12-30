import { PiClockDuotone, PiMapPinDuotone } from 'react-icons/pi';
import Field from '../../components/forms/Field';
import { useFormSend } from '../../components/forms/useFormSend';
import { footer } from '../../data/content';
import { contact } from '../../data/forms';
import FormPage, { Detail, EmailDetail, PhoneDetail } from './FormPage';

// /contact - where the navbar's Contact Us goes: the office details and a short message form.
export default function Contact() {
  const f = contact.fields;
  const d = contact.details;
  const send = useFormSend((data, name) => ({
    form: 'Contact',
    subject: `Message from ${name}`,
    name,
    email: data.email,
    phone: data.phone,
    fields: [
      ['Name', name],
      ['Email', data.email],
      ['Phone', data.phone],
      ['Message', data.message],
    ],
  }));

  return (
    <FormPage
      copy={contact}
      accent="red"
      send={send}
      aside={
        <address className="cf-details">
          <ul>
            <Detail icon={PiMapPinDuotone} label={d.address} value={footer.address} />
            <EmailDetail label={d.email} />
            <PhoneDetail label={d.phone} />
            <Detail icon={PiClockDuotone} label={d.hours} value={footer.hours} />
          </ul>
        </address>
      }
    >
      <Field label={f.name}>{(id) => <input id={id} name="name" autoComplete="name" required />}</Field>
      <Field label={f.email}>{(id) => <input id={id} name="email" type="email" autoComplete="email" required />}</Field>
      <Field label={f.phone} wide>
        {(id) => <input id={id} name="phone" type="tel" autoComplete="tel" />}
      </Field>
      <Field label={f.message} wide>
        {(id) => <textarea id={id} name="message" rows={5} required />}
      </Field>
    </FormPage>
  );
}
