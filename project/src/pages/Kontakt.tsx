
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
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

const inputClass =
  'w-full border border-border bg-white px-4 py-3 text-sm text-primary placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function Kontakt() {
  return (
    <>
      <PageMeta
        title="Kontakt – Be om tilbud | Taklink"
        description="Kontakt Lillestrøm Tak og Membran AS for befaring og uforpliktende tilbud på taktekking, flate tak, takmembran og rehabilitering i Romerike og Oslo."
      />

      <PageHero label="Kontakt" title="Be om tilbud">
        Fortell oss om taket ditt, så tar vi kontakt for å avtale befaring og gi deg et tilbud.
      </PageHero>

      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          {/* Enquiry form preview */}
          <FadeUp>
            <div className="space-y-6">
              <Field label="Navn" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className={inputClass}
                  placeholder="Ola Nordmann"
                />
              </Field>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="E-post" htmlFor="email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={inputClass}
                    placeholder="din@epost.no"
                  />
                </Field>

                <Field label="Telefonnummer" htmlFor="phone">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputClass}
                    placeholder="+47 900 00 000"
                  />
                </Field>
              </div>

              <Field label="Sted / adresse" htmlFor="location">
                <input
                  id="location"
                  name="location"
                  type="text"
                  autoComplete="street-address"
                  className={inputClass}
                  placeholder="Gate, poststed"
                />
              </Field>

              <Field label="Type tjeneste" htmlFor="service">
                <select
                  id="service"
                  name="service"
                  className={inputClass}
                  defaultValue=""
                >
                  <option value="" disabled>Velg tjeneste</option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Melding" htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className={`${inputClass} resize-y`}
                  placeholder="Beskriv gjerne hva du ønsker hjelp med"
                />
              </Field>

              <button
                type="button"
                disabled
                className="inline-flex items-center justify-center gap-2 bg-accent px-6 py-3 text-sm font-semibold text-white opacity-70 cursor-not-allowed"
              >
                Send melding
              </button>
            </div>
          </FadeUp>

          {/* Contact information */}
          <FadeUp delay={0.15}>
            <div className="border border-border bg-card p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                Kontaktinformasjon
              </h2>

              <ul className="mt-8 space-y-6">
                <li>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Kontaktperson
                  </p>
                  <p className="mt-1 text-base font-medium">
                    {COMPANY.contactPerson}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {COMPANY.contactRole}
                  </p>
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
                  <span className="text-base font-medium">
                    {COMPANY.address}
                  </span>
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
