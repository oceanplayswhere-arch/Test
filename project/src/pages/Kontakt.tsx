import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { FadeUp } from '@/components/Animated';
import PageMeta from '@/lib/PageMeta';
import { COMPANY } from '@/content/site';

const SERVICE_OPTIONS = [
  'Taktekking',
  'Takmembran',
  'Våtromsmembran',
  'Rehabilitering',
  'Service og vedlikehold',
  'Annet',
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  location: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  service?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  location: '',
  service: '',
  message: '',
};

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = 'Vennligst fyll inn navn ditt.';
  if (!form.email.trim()) {
    errors.email = 'Vennligst fyll inn e-postadressen din.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Vennligst oppgi en gyldig e-postadresse.';
  }
  if (!form.phone.trim()) {
    errors.phone = 'Vennligst fyll inn telefonnummeret ditt.';
  } else if (!/^[+\d][\d\s]{6,}$/.test(form.phone.trim())) {
    errors.phone = 'Vennligst oppgi et gyldig telefonnummer.';
  }
  if (!form.location.trim()) errors.location = 'Vennligst fyll inn sted eller adresse.';
  if (!form.service) errors.service = 'Vennligst velg type tjeneste.';
  if (!form.message.trim()) errors.message = 'Vennligst skriv en kort melding.';
  return errors;
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}

const inputClass =
  'w-full border border-border bg-white px-4 py-3 text-sm text-primary placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

export default function Kontakt() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).some((k) => validation[k as keyof FormErrors])) return;

    setSubmitting(true);
    // Demo form: no real transmission or storage
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      <PageMeta
        title="Kontakt – Be om tilbud | Taklink"
        description="Kontakt Lillestrøm Tak og Membran AS for befaring og uforpliktende tilbud på taktekking, flate tak, takmembran og rehabilitering i Romerike og Oslo."
      />

      <PageHero label="Kontakt" title="Be om tilbud">
        Fortell oss om taket ditt, så tar vi kontakt for å avtale befaring og gi deg et tilbud.
      </PageHero>

      {/* Demo banner */}
      <div className="bg-accent text-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium sm:text-base">
            Demonstrasjon: Dette skjemaet er en del av en designpresentasjon. Ingen henvendelser sendes eller lagres
            før nettsiden tas i bruk for fullt.
          </p>
        </div>
      </div>

      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Form */}
          <FadeUp>
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center border border-border bg-card p-10 sm:p-14">
                <CheckCircle2 className="h-12 w-12 text-accent" />
                <h2 className="mt-6 font-display text-3xl font-semibold">Takk for henvendelsen</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Dette er en demonstrasjonsside, så det ble ikke sendt noen melding. I den ferdige løsningen ville vi
                  tatt kontakt med deg i løpet av kort tid for å avtale befaring.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                  >
                    Send en ny melding
                  </button>
                  <Link
                    to="/tjenester"
                    className="inline-flex items-center gap-2 border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                  >
                    Se våre tjenester <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <Field label="Navn" htmlFor="name" error={errors.name}>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className={inputClass}
                    value={form.name}
                    onChange={(e) => update('name')(e.target.value)}
                    aria-invalid={!!errors.name}
                    placeholder="Ola Nordmann"
                  />
                </Field>

                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="E-post" htmlFor="email" error={errors.email}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={inputClass}
                      value={form.email}
                      onChange={(e) => update('email')(e.target.value)}
                      aria-invalid={!!errors.email}
                      placeholder="din@epost.no"
                    />
                  </Field>

                  <Field label="Telefonnummer" htmlFor="phone" error={errors.phone}>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className={inputClass}
                      value={form.phone}
                      onChange={(e) => update('phone')(e.target.value)}
                      aria-invalid={!!errors.phone}
                      placeholder="+47 900 00 000"
                    />
                  </Field>
                </div>

                <Field label="Sted / adresse" htmlFor="location" error={errors.location}>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    autoComplete="street-address"
                    className={inputClass}
                    value={form.location}
                    onChange={(e) => update('location')(e.target.value)}
                    aria-invalid={!!errors.location}
                    placeholder="Gate, poststed"
                  />
                </Field>

                <Field label="Type tjeneste" htmlFor="service" error={errors.service}>
                  <select
                    id="service"
                    name="service"
                    className={`${inputClass} ${form.service ? '' : 'text-muted-foreground/60'}`}
                    value={form.service}
                    onChange={(e) => update('service')(e.target.value)}
                    aria-invalid={!!errors.service}
                  >
                    <option value="">Velg tjeneste</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Melding" htmlFor="message" error={errors.message}>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className={`${inputClass} resize-y`}
                    value={form.message}
                    onChange={(e) => update('message')(e.target.value)}
                    aria-invalid={!!errors.message}
                    placeholder="Beskriv gjerne hva du ønsker hjelp med"
                  />
                </Field>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      Sender <Loader2 className="h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    'Send melding'
                  )}
                </button>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Ved å sende inn dette skjemaet aksepterer du vår{' '}
                  <Link to="/personvern" className="font-medium text-accent underline underline-offset-2 hover:text-accent-dark">
                    personvernerklæring
                  </Link>
                  .
                </p>
              </form>
            )}
          </FadeUp>

          {/* Contact info */}
          <FadeUp delay={0.15}>
            <div className="border border-border bg-card p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">Kontaktinformasjon</h2>

              <ul className="mt-8 space-y-6">
                <li>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Kontaktperson</p>
                  <p className="mt-1 text-base font-medium">{COMPANY.contactPerson}</p>
                  <p className="text-sm text-muted-foreground">{COMPANY.contactRole}</p>
                </li>
                <li>
                  <a href={COMPANY.phoneHref} className="flex items-center gap-3 text-base font-medium transition-colors hover:text-accent">
                    <span className="flex h-10 w-10 items-center justify-center bg-background border border-border">
                      <Phone className="h-4 w-4 text-accent" />
                    </span>
                    {COMPANY.phone}
                  </a>
                </li>
                <li>
                  <a href={COMPANY.emailHref} className="flex items-center gap-3 text-base font-medium transition-colors hover:text-accent">
                    <span className="flex h-10 w-10 items-center justify-center bg-background border border-border">
                      <Mail className="h-4 w-4 text-accent" />
                    </span>
                    {COMPANY.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center bg-background border border-border">
                    <MapPin className="h-4 w-4 text-accent" />
                  </span>
                  <span className="text-base font-medium">{COMPANY.address}</span>
                </li>
              </ul>

              <div className="mt-10 border-t border-border pt-8">
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  <Clock className="h-4 w-4 text-accent" />
                  Åpningstider
                </p>
                <dl className="mt-4 space-y-2">
                  {COMPANY.openingHours.map((entry) => (
                    <div key={entry.days} className="flex justify-between gap-4 text-sm sm:text-base">
                      <dt className="text-muted-foreground">{entry.days}</dt>
                      <dd className="font-medium">{entry.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
