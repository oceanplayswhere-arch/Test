import { Link } from 'react-router-dom';
import PageMeta from '@/lib/PageMeta';

export default function NotFound() {
  return (
    <>
      <PageMeta title="Siden ble ikke funnet | Taklink" description="Siden du lette etter finnes ikke." />
      <section className="flex min-h-[70vh] items-center bg-background">
        <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <p className="font-display text-6xl font-semibold text-accent sm:text-7xl">404</p>
          <h1 className="mt-6 font-display text-3xl font-semibold sm:text-4xl">Siden ble ikke funnet</h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            Siden du leter etter finnes ikke eller har flyttet. Gå tilbake til forsiden, eller ta kontakt med oss.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Til forsiden
            </Link>
            <Link
              to="/kontakt"
              className="inline-flex items-center border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              Kontakt oss
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
