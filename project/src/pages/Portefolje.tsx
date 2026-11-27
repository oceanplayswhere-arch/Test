import { Link } from 'react-router-dom';
import { ImageOff, ArrowRight, Camera, MapPin, FileText, CalendarDays } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { FadeUp, Stagger, StaggerItem } from '@/components/Animated';
import PageMeta from '@/lib/PageMeta';

interface ProjectCardData {
  title: string;
  location: string;
  workType: string;
  year: string;
  area: string;
  description: string;
  images: number;
}

const PROJECTS: ProjectCardData[] = [
  {
    title: 'Prosjekttittel kommer',
    location: 'Sted',
    workType: 'Arbeidstype',
    year: 'År',
    area: 'Areal (m²)',
    description:
      'Plassholder for prosjektbeskrivelse. Denne kortene fylles med reelle prosjekter når Taklink har godkjent innholdet.',
    images: 2,
  },
  {
    title: 'Prosjekttittel kommer',
    location: 'Sted',
    workType: 'Arbeidstype',
    year: 'År',
    area: 'Areal (m²)',
    description:
      'Plassholder for prosjektbeskrivelse. Denne kortene fylles med reelle prosjekter når Taklink har godkjent innholdet.',
    images: 3,
  },
  {
    title: 'Prosjekttittel kommer',
    location: 'Sted',
    workType: 'Arbeidstype',
    year: 'År',
    area: 'Areal (m²)',
    description:
      'Plassholder for prosjektbeskrivelse. Denne kortene fylles med reelle prosjekter når Taklink har godkjent innholdet.',
    images: 2,
  },
  {
    title: 'Prosjekttittel kommer',
    location: 'Sted',
    workType: 'Arbeidstype',
    year: 'År',
    area: 'Areal (m²)',
    description:
      'Plassholder for prosjektbeskrivelse. Denne kortene fylles med reelle prosjekter når Taklink har godkjent innholdet.',
    images: 3,
  },
  {
    title: 'Prosjekttittel kommer',
    location: 'Sted',
    workType: 'Arbeidstype',
    year: 'År',
    area: 'Areal (m²)',
    description:
      'Plassholder for prosjektbeskrivelse. Denne kortene fylles med reelle prosjekter når Taklink har godkjent innholdet.',
    images: 2,
  },
  {
    title: 'Prosjekttittel kommer',
    location: 'Sted',
    workType: 'Arbeidstype',
    year: 'År',
    area: 'Areal (m²)',
    description:
      'Plassholder for prosjektbeskrivelse. Denne kortene fylles med reelle prosjekter når Taklink har godkjent innholdet.',
    images: 2,
  },
];

function PlaceholderImage({ label = 'Prosjektbilde kommer' }: { label?: string }) {
  return (
    <div className="flex aspect-[16/9] flex-col items-center justify-center gap-2 border border-border bg-[#DDD8D2]">
      <ImageOff className="h-7 w-7 text-muted-foreground/60" />
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}

function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-shadow duration-300 hover:shadow-lg">
      <div className="p-4 sm:p-5">
        <span className="inline-flex items-center bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white">
          Demonstrasjonsinnhold
        </span>
      </div>
      <div className="space-y-3 px-4 pb-4 sm:px-5 sm:pb-5">
        <PlaceholderImage />
        {Array.from({ length: Math.min(project.images - 1, 2) }).map((_, i) => (
          <PlaceholderImage key={i} />
        ))}
      </div>
      <div className="flex-1 px-4 pb-6 sm:px-5 sm:pb-8">
        <h3 className="font-display text-2xl font-semibold">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{project.description}</p>
        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-5 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-accent" />
            <dt className="sr-only">Sted</dt>
            <dd className="text-muted-foreground">{project.location}</dd>
          </div>
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 shrink-0 text-accent" />
            <dt className="sr-only">Arbeidstype</dt>
            <dd className="text-muted-foreground">{project.workType}</dd>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-accent" />
            <dt className="sr-only">År</dt>
            <dd className="text-muted-foreground">{project.year}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Camera className="h-4 w-4 shrink-0 text-accent" />
            <dt className="sr-only">Areal</dt>
            <dd className="text-muted-foreground">{project.area}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

const NEEDED_FROM_TAKLINK = [
  {
    title: 'Prosjektbilder',
    text: 'Før og etter-bilder av utførte takarbeider, gjerne med godkjennelse fra byggeier.',
  },
  {
    title: 'Prosjektinformasjon',
    text: 'Tittel, sted, arbeidstype, årstall og areal for hvert prosjekt som skal vises frem.',
  },
  {
    title: 'Beskrivelser',
    text: 'Kort tekst om hva jobben innebar og hvilken løsning som ble valgt.',
  },
  {
    title: 'Godkjennelser',
    text: 'Bekreftelse på hvilke prosjekter som kan vises offentlig på nettsiden.',
  },
];

export default function Portefolje() {
  return (
    <>
      <PageMeta
        title="Portefølje – Prosjekter | Taklink"
        description="Se eksempler på takarbeider utført av Lillestrøm Tak og Membran AS i Romerike og Oslo. Prosjektpresentasjon under utvikling."
      />

      <PageHero label="Portefølje" title="Våre prosjekter">
        En samling av prosjekter vi har utført. Denne siden fylles med reelt innhold fortløpende.
      </PageHero>

      {/* Demonstration banner */}
      <div className="bg-accent text-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium sm:text-base">
            Demonstrasjonsside: Denne porteføljen er en mal som venter på ekte prosjektbilder og informasjon fra
            Taklink. Ingen prosjekter som vises her er reelle.
          </p>
        </div>
      </div>

      {/* Editorial intro */}
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <FadeUp>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Håndverk som taler for seg selv</h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Gode takarbeider kjennes igjen på detaljene: riktig utført membran, gjennomtenkt avvanning og en pen
              helhetlig overflate. På denne siden vil vi vise frem utvalgte prosjekter fra Oslo og Akershus – fra
              mindre bygg til større flate tak.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Før siden publiseres med reelle prosjekter, samarbeider vi med Taklink om å plukke de mest
              illustrerende jobbene frem.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Project placeholders */}
      <section className="bg-background pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Stagger className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
            {PROJECTS.map((project, i) => (
              <StaggerItem key={i} className={i % 3 === 1 ? 'lg:mt-8' : ''}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* What Taklink needs to supply */}
      <section className="bg-card py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
              Dette trenger Taklink å levere
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              For at porteføljen skal bli en troverdig presentasjon av bedriften, trenger vi et lite sett med
              informasjon og bilder.
            </p>
          </FadeUp>
          <Stagger className="mt-12 grid gap-8 sm:grid-cols-2">
            {NEEDED_FROM_TAKLINK.map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-0.5 w-10 bg-accent" />
                <h3 className="mt-4 font-display text-xl font-semibold sm:text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.text}</p>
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
