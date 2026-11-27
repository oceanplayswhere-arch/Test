import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, User, ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { FadeUp, Stagger, StaggerItem } from '@/components/Animated';
import PageMeta from '@/lib/PageMeta';
import { COMPANY } from '@/content/site';

const VALUES = [
  {
    title: 'Faglig kvalitet',
    text: 'Godt håndverk og grundig forberedelse er grunnlaget for alt vi utfører – det skal tåle både vær og vind i mange år.',
  },
  {
    title: 'Personlig tilgjengelighet',
    text: 'Du snakker direkte med folk som står for arbeidet, og som følger saken din fra befaring til ferdig resultat.',
  },
  {
    title: 'Ærlighet og transparens',
    text: 'Vi gir en ærlig vurdering av takets tilstand og hva som faktisk trengs – ikke mer enn det.',
  },
  {
    title: 'Langsiktig perspektiv',
    text: 'Et tak er en langsiktig investering. Vi foreslår løsninger som gir mest verdi over hele takets levetid.',
  },
];

const SPECIALISATIONS = [
  { title: 'Flate tak', anchor: '/tjenester#flate-tak' },
  { title: 'Takmembran', anchor: '/tjenester#takmembran' },
  { title: 'Rehabilitering', anchor: '/tjenester#rehabilitering' },
  { title: 'Vedlikeholdsavtaler', anchor: '/tjenester#vedlikeholdsavtaler' },
];

export default function OmOss() {
  return (
    <>
      <PageMeta
        title="Om oss – Lillestrøm Tak og Membran AS | Taklink"
        description="Lillestrøm Tak og Membran AS er spesialisert på flate tak, takmembran og rehabilitering for mindre og mellomstore bygg i Oslo og Akershus."
      />

      <PageHero label="Om oss" title="Takspesialister du kan stole på">
        Et lite, faglig sterkt selskap med hovedvekt på flate tak og membranløsninger i Romerike og Oslo.
      </PageHero>

      {/* 01 – Hvem vi er */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">01 – Hvem vi er</p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
              Et faglig sterkt og personlig selskap
            </h2>
          </FadeUp>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <FadeUp>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Lillestrøm Tak og Membran AS (Taklink) er et selskap som spesialiserer seg på flate og lett skrånende
                tak, takbelegg, membraner og tilhørende fag. Vi betjener hovedsakelig mindre og mellomstore bygg i Oslo
                og Akershus.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Hos oss møter du fagfolk med genuin interesse for yrket. Vi tror på tett dialog, ærlige råd og godt
                håndverk – og på at det beste resultatet oppnås når kunden blir hørt fra start til slutt.
              </p>
            </FadeUp>
            <FadeUp delay={0.15}>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Vi arbeider med både nye tak og rehabilitering av eksisterende konstruksjoner. Ved å kombinere godt
                håndverk med moderne materialer sørger vi for at taket fungerer slik det skal gjennom hele årstidene.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Vil du høre mer om hvordan vi kan hjelpe deg med taket ditt, er det bare å ta kontakt – vi kommer gjerne
                på befaring.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 02 – Våre verdier */}
      <section className="bg-card py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">02 – Våre verdier</p>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Slik jobber vi</h2>
          </FadeUp>
          <Stagger className="mt-12 grid gap-8 sm:grid-cols-2">
            {VALUES.map((value) => (
              <StaggerItem key={value.title}>
                <div className="h-0.5 w-10 bg-accent" />
                <h3 className="mt-4 font-display text-xl font-semibold sm:text-2xl">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{value.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 03 – Spesialisering */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">03 – Spesialisering</p>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
              Der vi er sterkest
            </h2>
          </FadeUp>
          <Stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SPECIALISATIONS.map((item, i) => (
              <StaggerItem key={item.title}>
                <p className="font-display text-3xl font-semibold text-accent">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl font-semibold sm:text-2xl">{item.title}</h3>
                <Link
                  to={item.anchor}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent-dark"
                >
                  Les mer <ArrowRight className="h-4 w-4" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 04 – Dekningsområde */}
      <section className="bg-primary py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">04 – Dekningsområde</p>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Oslo og Akershus</h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
              Vårt hovedmarked er Oslo og Akershus, med særlig tetthet på Romerike og Lillestrøm-området. Vi betjener
              mindre og mellomstore bygg i regionen.
            </p>
          </FadeUp>
          <Stagger className="mt-12 flex flex-wrap gap-4">
            {['Lillestrøm', 'Romerike', 'Oslo', 'Akershus'].map((area) => (
              <StaggerItem key={area}>
                <span className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-sm font-medium text-white/85">
                  <MapPin className="h-4 w-4 text-accent" />
                  {area}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 05 – Daglig leder */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">05 – Daglig leder</p>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Personen bak Taklink</h2>
          </FadeUp>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            <FadeUp className="md:col-span-1">
              <div className="flex aspect-[3/4] flex-col items-center justify-center gap-3 border border-border bg-[#DDD8D2]">
                <User className="h-12 w-12 text-muted-foreground/60" />
                <p className="text-sm font-medium text-muted-foreground">Portrettbilde kommer</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground/70">Demonstrasjonsinnhold</p>
              </div>
            </FadeUp>
            <FadeUp delay={0.15} className="md:col-span-2">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-2xl font-semibold sm:text-3xl">{COMPANY.contactPerson}</h3>
                  <p className="mt-2 text-sm font-medium uppercase tracking-widest text-accent">
                    {COMPANY.contactRole}
                  </p>
                  <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {COMPANY.contactPerson} er daglig leder i Lillestrøm Tak og Membran AS og ditt naturlige
                    kontaktpunkt for befaring, tilbud og spørsmål om takarbeider.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Kontaktinformasjon
                  </p>
                  <ul className="mt-4 space-y-4">
                    <li>
                      <a
                        href={COMPANY.phoneHref}
                        className="flex items-center gap-3 text-base font-medium transition-colors hover:text-accent"
                      >
                        <span className="flex h-10 w-10 items-center justify-center bg-card border border-border">
                          <Phone className="h-4 w-4 text-accent" />
                        </span>
                        {COMPANY.phone}
                      </a>
                    </li>
                    <li>
                      <a
                        href={COMPANY.emailHref}
                        className="flex items-center gap-3 text-base font-medium transition-colors hover:text-accent"
                      >
                        <span className="flex h-10 w-10 items-center justify-center bg-card border border-border">
                          <Mail className="h-4 w-4 text-accent" />
                        </span>
                        {COMPANY.email}
                      </a>
                    </li>
                    <li className="flex items-center gap-3 text-base font-medium">
                      <span className="flex h-10 w-10 items-center justify-center bg-card border border-border">
                        <MapPin className="h-4 w-4 text-accent" />
                      </span>
                      {COMPANY.address}
                    </li>
                  </ul>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background pb-20 lg:pb-24">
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
