import { Link } from 'react-router-dom';
import PageHero from '@/components/PageHero';
import { FadeUp } from '@/components/Animated';
import PageMeta from '@/lib/PageMeta';
import { COMPANY } from '@/content/site';

const SECTIONS = [
  {
    title: 'Om denne erklæringen',
    body: [
      'Dette er et utkast til personvernerklæring utarbeidet som en del av en designpresentasjon for Lillestrøm Tak og Membran AS. Den er IKKE en juridisk godkjent personvernerklæring og bør ikke behandles som slik.',
      'En endelig personvernerklæring må godkjennes og tilpasses den faktiske behandlingen av personopplysninger før nettsiden tas i bruk for innsamling av reelle kundeopplysninger.',
    ],
  },
  {
    title: 'Hvilke opplysninger vi samler inn',
    body: [
      'I den ferdige løsningen vil kontaktskjemaet kunne inneholde navn, e-postadresse, telefonnummer, sted eller adresse, samt meldingen du sender til oss. Disse opplysningene brukes utelukkende til å kontakte deg vedrørende din henvendelse.',
      'I den nåværende demonstrasjonsversjonen blir ingen henvendelser sendt eller lagret.',
    ],
  },
  {
    title: 'Hvordan opplysningene brukes',
    body: [
      'Opplysninger du oppgir i kontaktskjemaet vil i den ferdige løsningen bli brukt til å svare på henvendelser, avtale befaring og utarbeide tilbud. De vil ikke bli solgt delt med tredjeparter til markedsføringsformål.',
    ],
  },
  {
    title: 'Din rett til innsyn og sletting',
    body: [
      'Etter personvernforordningen (GDPR) har du rett til å be om innsyn i, retting eller sletting av opplysninger vi måtte ha registrert om deg. Du kan når som helst kontakte oss på ' +
        COMPANY.email +
        ' for å gjøre bruk av disse rettighetene.',
    ],
  },
  {
    title: 'Kontakt',
    body: [
      'Har du spørsmål om denne erklæringen eller vår behandling av personopplysninger, kan du kontakte ' +
        COMPANY.contactPerson +
        ' på ' +
        COMPANY.email +
        ' eller ' +
        COMPANY.phone +
        '.',
    ],
  },
];

export default function Personvern() {
  return (
    <>
      <PageMeta
        title="Personvern | Taklink"
        description="Utkast til personvernerklæring for Lillestrøm Tak og Membran AS. Demonstrasjonsinnhold – ikke juridisk godkjent."
      />

      <PageHero label="Personvern" title="Personvernerklæring">
        Utkast under utarbeiding for Lillestrøm Tak og Membran AS.
      </PageHero>

      <div className="bg-accent text-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium sm:text-base">
            Demonstrasjonsutkast: Dette er ikke en juridisk godkjent personvernerklæring. En endelig versjon må
            godkjennes før reell innsamling av kundeopplysninger starter.
          </p>
        </div>
      </div>

      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <p className="text-sm text-muted-foreground">Sist oppdatert: November {COMPANY.year}</p>
          </FadeUp>
          <div className="mt-10 space-y-12">
            {SECTIONS.map((section, i) => (
              <FadeUp key={section.title} delay={i * 0.05}>
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">{section.title}</h2>
                {section.body.map((paragraph, j) => (
                  <p key={j} className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {paragraph}
                  </p>
                ))}
              </FadeUp>
            ))}
          </div>
          <FadeUp>
            <p className="mt-16 border-t border-border pt-8 text-sm text-muted-foreground">
              Har du spørsmål om personvern?{' '}
              <Link to="/kontakt" className="font-medium text-accent underline underline-offset-2 hover:text-accent-dark">
                Kontakt oss
              </Link>
              .
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
