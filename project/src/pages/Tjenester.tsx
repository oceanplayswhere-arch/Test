import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { FadeUp, Stagger, StaggerItem } from '@/components/Animated';
import PageMeta from '@/lib/PageMeta';

interface Service {
  id: string;
  number: string;
  title: string;
  paragraphs: [string, string];
  checklist: string[];
}

const SERVICES: Service[] = [
  {
    id: 'flate-tak',
    number: '01',
    title: 'Flate tak',
    paragraphs: [
      'Flate tak stiller høye krav til både materialer og utførelse. Vi leverer komplette takløsninger for mindre og mellomstore bygg – fra nytt tak til rehabilitering av eksisterende konstruksjoner.',
      'Vi tilrettelegger for god avvanning og isolering, slik at taket fungerer som det skal gjennom hele årstidene og over mange år.',
    ],
    checklist: [
      'Nyttekking av flate tak',
      'Rehabilitering av eksisterende flate tak',
      'Takavvanning og drenering',
      'Takisolering',
    ],
  },
  {
    id: 'takmembran',
    number: '02',
    title: 'Takmembran',
    paragraphs: [
      'Membranløsninger er en effektiv måte å beskytte tak og konstruksjoner mot vanninntrenging. Vi arbeider med takbelegg, membraner og folieløsninger tilpasset norske forhold.',
      'Riktig montering er avgjørende for levetiden. Vi gjennomfører alt arbeidet grundig, med god detaljløsning rundt gjennomføringer, kanter og overganger.',
    ],
    checklist: ['Ett- og tolags tekking', 'Membraner i betongkonstruksjoner', 'Spesialmembraner', 'Radonsperre'],
  },
  {
    id: 'rehabilitering',
    number: '03',
    title: 'Rehabilitering',
    paragraphs: [
      'Et tak som lekker eller er slitt kan gi kostbare skader hvis det ikke følges opp. Vi rehabiliterer eksisterende tak med løsninger tilpasset byggets behov og tilstand.',
      'Vi starter med en befaring og kartlegging, og gir deg et oversiktlig grunnlag for hva som lønner seg å reparere eller fornye.',
    ],
    checklist: ['Befaring og kartlegging', 'Reparasjon av skadd takbelegg', 'Oppgradering av avvanning', 'Tilrettelegging mot fremtidige skader'],
  },
  {
    id: 'vedlikeholdsavtaler',
    number: '04',
    title: 'Vedlikeholdsavtaler',
    paragraphs: [
      'Regelmessig inspeksjon og vedlikehold er den enkleste måten å ivareta takets tilstand på og å fange opp små skader før de utvikler seg.',
      'Med en vedlikeholdsavtale følger vi jevnlig med på taket ditt, gir tilbakemeldinger på tilstanden og utfører det vedlikeholdet som trengs.',
    ],
    checklist: ['Regelmessige takinspeksjoner', 'Tilstandsrapport og tilbakemeldinger', 'Forebyggende vedlikehold', 'Rask respons ved skader'],
  },
];

const PROCESS_STEPS = ['Kontakt', 'Befaring og kartlegging', 'Planlegging', 'Gjennomføring'];

export default function Tjenester() {
  return (
    <>
      <PageMeta
        title="Tjenester – Flate tak, takmembran og rehabilitering | Taklink"
        description="Taktekking, takmembran, våtromsmembran, rehabilitering og vedlikeholdsavtaler for mindre og mellomstore bygg i Romerike og Oslo."
      />

      <PageHero label="Tjenester" title="Tjenester vi leverer">
        Spesialisert på flate tak, takmembran og rehabilitering for mindre og mellomstore bygg i Romerike og Oslo.
      </PageHero>

      {SERVICES.map((service, i) => (
        <section
          key={service.id}
          id={service.id}
          className={`scroll-mt-24 py-16 lg:py-24 ${i % 2 === 0 ? 'bg-background' : 'bg-card'}`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[7rem] font-bold leading-none text-border/60 sm:text-[10rem] lg:text-[14rem]"
              >
                {service.number}
              </span>
              <FadeUp className="relative">
                <div className="max-w-2xl">
                  <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">{service.title}</h2>
                  <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {service.paragraphs[0]}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {service.paragraphs[1]}
                  </p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {service.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm font-medium sm:text-base">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-accent">
                          <Check className="h-3.5 w-3.5 text-white" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>
      ))}

      {/* Process */}
      <section className="bg-primary py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Slik jobber vi</h2>
          </FadeUp>
          <Stagger className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <StaggerItem key={step}>
                <p className="font-display text-4xl font-semibold text-accent sm:text-5xl">0{i + 1}</p>
                <h3 className="mt-4 font-display text-xl font-semibold sm:text-2xl">{step}</h3>
                <div className="mt-4 h-0.5 w-10 bg-accent" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex flex-col items-start justify-between gap-8 border border-border bg-card p-10 sm:p-14 md:flex-row md:items-center">
            <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-4xl">
              Klar for en uforpliktende befaring?
            </h2>
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Be om tilbud <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
