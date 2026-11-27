import { Link } from 'react-router-dom';
import { ImageOff, ArrowRight } from 'lucide-react';
import { FadeUp, Stagger, StaggerItem } from '@/components/Animated';
import { HOME_IMAGES } from '@/content/site';
import PageMeta from '@/lib/PageMeta';

const SERVICES = [
  {
    title: 'Flate tak',
    description: 'Profesjonelle løsninger for nye flate tak og rehabilitering av eksisterende tak.',
    anchor: '/tjenester#flate-tak',
    image: HOME_IMAGES.serviceFlatRoof,
  },
  {
    title: 'Takmembran',
    description: 'Membranløsninger som bidrar til å beskytte tak og konstruksjoner mot vanninntrenging.',
    anchor: '/tjenester#takmembran',
    image: HOME_IMAGES.serviceMembrane,
  },
  {
    title: 'Rehabilitering',
    description: 'Rehabilitering av eksisterende tak med løsninger tilpasset byggets behov.',
    anchor: '/tjenester#rehabilitering',
    image: HOME_IMAGES.serviceRehabilitation,
  },
  {
    title: 'Vedlikeholdsavtaler',
    description: 'Oppfølging, inspeksjon og vedlikehold for å ivareta takets tilstand.',
    anchor: '/tjenester#vedlikeholdsavtaler',
    image: HOME_IMAGES.serviceMaintenance,
  },
];

const TRUST_ITEMS = ['Autorisert takentreprenør', 'Romerike og Oslo', 'Garanti på utførelse', 'Rask respons'];

const WHY_US = [
  {
    title: 'Faglig kompetanse',
    text: 'Vi jobber med flate tak, membraner og tekking hver dag, og holder oss faglig oppdatert på materialer og løsninger.',
  },
  {
    title: 'Personlig oppfølging',
    text: 'Du snakker direkte med oss som utfører arbeidet – fra første befaring til siste gjennomgang.',
  },
  {
    title: 'Kvalitet i arbeidet',
    text: 'Grundig forberedelse og godt håndverk er utgangspunktet for et tak som står i mot vær og vind.',
  },
  {
    title: 'Langsiktig perspektiv',
    text: 'Vi ser på hele takets levetid, ikke bare neste årstid – med løsninger som forebygger fremtidige skader.',
  },
];

const PLACEHOLDER_LABEL = 'Demonstrasjonsinnhold';
const PLACEHOLDER_TEXT = 'Prosjektbilde kommer';

function ProjectPlaceholder({ tall = false }: { tall?: boolean }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 border border-border bg-[#DDD8D2] ${
        tall ? 'aspect-[16/9]' : 'aspect-[16/9]'
      }`}
    >
      <ImageOff className="h-8 w-8 text-muted-foreground/60" />
      <p className="text-sm font-medium text-muted-foreground">{PLACEHOLDER_TEXT}</p>
      <p className="text-xs uppercase tracking-widest text-muted-foreground/70">{PLACEHOLDER_LABEL}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <PageMeta
        title="Taklink – Taktekker Lillestrøm | Flate tak, takmembran og rehabilitering"
        description="Lillestrøm Tak og Membran AS – profesjonell taktekking, flate tak, takmembran, rehabilitering og vedlikeholdsavtaler i Romerike og Oslo. Be om uforpliktende tilbud."
      />

      {/* Hero with integrated trust bar */}
      <section className="relative flex min-h-[90vh] flex-col justify-end overflow-hidden">
        <img
          src={HOME_IMAGES.hero.src}
          alt={HOME_IMAGES.hero.alt}
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        <div className="absolute inset-0 bg-accent opacity-10" />

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl pb-16 pt-40 lg:pb-20">
            <FadeUp>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent sm:text-sm">
                Lillestrøm · Romerike · Oslo
              </p>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Profesjonelle takløsninger i Romerike og Oslo
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                Spesialisert på flate tak, takmembran og rehabilitering. Profesjonelle takløsninger for mindre og
                mellomstore bygg.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/kontakt"
                  className="inline-flex items-center bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                >
                  Be om tilbud
                </Link>
                <Link
                  to="/tjenester"
                  className="inline-flex items-center border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Se våre tjenester
                </Link>
              </div>
            </FadeUp>
          </div>

          {/* Trust bar integrated at hero bottom */}
          <FadeUp delay={0.2}>
            <div className="border-t border-white/15 bg-black/30 py-5 backdrop-blur-sm">
              <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
                {TRUST_ITEMS.map((item) => (
                  <li key={item} className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 sm:text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Hva vi gjør</p>
            <div className="mt-4 h-px w-16 bg-border" />
            <h2 className="mt-6 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Tjenester vi leverer</h2>
          </FadeUp>

          <Stagger className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-x-12">
            {SERVICES.map((service, i) => (
              <StaggerItem
                key={service.title}
                className={`group ${i % 2 === 1 ? 'lg:mt-8' : ''} ${i >= 2 ? 'lg:-mt-8' : ''}`}
              >
                <article className="flex h-full flex-col overflow-hidden border border-border bg-card">
                  <div className="overflow-hidden">
                    <img
                      src={service.image.src}
                      alt={service.image.alt}
                      width={800}
                      height={450}
                      loading="lazy"
                      className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="font-display text-2xl font-semibold">{service.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {service.description}
                    </p>
                    <Link
                      to={service.anchor}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-dark"
                    >
                      Les mer <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-primary py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Hvorfor velge oss</h2>
          </FadeUp>
          <Stagger className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-0.5 w-10 bg-accent" />
                <h3 className="mt-5 font-display text-xl font-semibold sm:text-2xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/55 sm:text-base">{item.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Portfolio preview */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Portefølje</p>
            <div className="mt-4 h-px w-16 bg-border" />
            <h2 className="mt-6 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Våre prosjekter</h2>
          </FadeUp>

          <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <StaggerItem key={i}>
                <ProjectPlaceholder />
              </StaggerItem>
            ))}
          </Stagger>

          <FadeUp>
            <div className="mt-12 text-center">
              <Link
                to="/portefolje"
                className="inline-flex items-center gap-2 border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
              >
                Se alle prosjekter <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Asymmetric CTA */}
      <section className="bg-background pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2">
            <FadeUp className="flex flex-col justify-center bg-primary p-10 text-white sm:p-14">
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                Klar for en uforpliktende befaring?
              </h2>
              <div className="mt-8">
                <Link
                  to="/kontakt"
                  className="inline-flex items-center bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                >
                  Be om tilbud
                </Link>
              </div>
            </FadeUp>
            <FadeUp delay={0.15} className="flex items-center bg-card p-10 sm:p-14">
              <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                Ta kontakt for en befaring av taket ditt. Vi vurderer tilstanden, foreslår løsninger og gir deg et
                oversiktlig grunnlag for å velge vei videre.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
