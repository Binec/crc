import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { LockKeyhole, ShieldCheck } from 'lucide-react';
import { ArrowButton } from './ArrowButton';
import { PHONE_DISPLAY, PHONE_LINK, SECURE_FORM } from '../data';

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  provider: string;
  inquiry: string;
};

const initialValues: FormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  provider: '',
  inquiry: 'Myself',
};

export default function InsuranceForm({ compact = false }: { compact?: boolean }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [prepared, setPrepared] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const update = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const key = event.target.name as keyof FormValues;
    setValues((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setPrepared(false);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!values.firstName.trim()) nextErrors.firstName = 'Enter your first name.';
    if (!values.lastName.trim()) nextErrors.lastName = 'Enter your last name.';
    if (!/^\S+@\S+\.\S+$/.test(values.email)) nextErrors.email = 'Enter a valid email address.';
    if (values.phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Enter a valid phone number.';
    if (!values.provider) nextErrors.provider = 'Select your insurance provider.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    const subject = `Confidential insurance verification request — ${values.firstName} ${values.lastName}`;
    const body = [
      'Hello Create Recovery Center admissions team,',
      '',
      'I would like to request a confidential insurance verification.',
      '',
      `Name: ${values.firstName} ${values.lastName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Insurance provider: ${values.provider}`,
      `I am inquiring for: ${values.inquiry}`,
      '',
      'Please contact me about my options. I understand that I need to send this email for my request to be received.',
    ].join('\n');

    setPrepared(true);
    window.location.href = `mailto:admissions@createrecoverycenter.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className={`insurance-card${compact ? ' compact' : ''}`}>
      <div className="form-heading">
        <span className="form-heading-icon" aria-hidden="true"><ShieldCheck /></span>
        <div>
          <h2>Free Insurance Verification</h2>
          <p>100% confidential · No obligation to enroll</p>
        </div>
      </div>

      <form ref={formRef} onSubmit={submit} noValidate>
        <fieldset className="inquiry-toggle">
          <legend className="sr-only">I am inquiring for</legend>
          {['Myself', 'A loved one'].map((option) => (
            <label key={option} className={values.inquiry === option ? 'selected' : ''}>
              <input
                type="radio"
                name="inquiry"
                value={option}
                checked={values.inquiry === option}
                onChange={update}
              />
              {option}
            </label>
          ))}
        </fieldset>

        <div className="form-grid">
          <label>
            <span>First name *</span>
            <input
              name="firstName"
              autoComplete="given-name"
              placeholder="First name"
              value={values.firstName}
              onChange={update}
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={errors.firstName ? 'firstName-error' : undefined}
            />
            {errors.firstName && <small className="field-error" id="firstName-error">{errors.firstName}</small>}
          </label>
          <label>
            <span>Last name *</span>
            <input
              name="lastName"
              autoComplete="family-name"
              placeholder="Last name"
              value={values.lastName}
              onChange={update}
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={errors.lastName ? 'lastName-error' : undefined}
            />
            {errors.lastName && <small className="field-error" id="lastName-error">{errors.lastName}</small>}
          </label>
          <label>
            <span>Email *</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={update}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && <small className="field-error" id="email-error">{errors.email}</small>}
          </label>
          <label>
            <span>Phone number *</span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="(555) 000-0000"
              value={values.phone}
              onChange={update}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && <small className="field-error" id="phone-error">{errors.phone}</small>}
          </label>
          <label className="full-field">
            <span>Insurance provider *</span>
            <select
              name="provider"
              value={values.provider}
              onChange={update}
              aria-invalid={Boolean(errors.provider)}
              aria-describedby={errors.provider ? 'provider-error' : undefined}
            >
              <option value="">Select your provider</option>
              <option>Aetna</option>
              <option>Anthem</option>
              <option>Blue Cross Blue Shield</option>
              <option>Cigna</option>
              <option>GEHA</option>
              <option>Humana</option>
              <option>Tufts Health Plan</option>
              <option>UnitedHealthcare</option>
              <option>Another provider</option>
              <option>Not sure</option>
            </select>
            {errors.provider && <small className="field-error" id="provider-error">{errors.provider}</small>}
          </label>
        </div>

        <ArrowButton type="submit" className="form-submit">Prepare Verification Request</ArrowButton>
        <p className="form-privacy"><LockKeyhole aria-hidden="true" /> Submitting opens your email app so you can review and send your request.</p>

        {prepared && (
          <div className="form-status" role="status">
            <strong>Your request is ready.</strong> Review and send it in your email app to complete your request. No information has been sent by this page.
          </div>
        )}
      </form>

      <div className="form-alternate">
        <a href={SECURE_FORM} target="_blank" rel="noreferrer">Use the secure website form</a>
        <span className="form-phone">or call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a></span>
      </div>
    </div>
  );
}
