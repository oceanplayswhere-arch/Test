import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY, NAV_LINKS, FOOTER_SERVICES } from '@/content/site';

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold text-white">Taklink</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Lillestrøm Tak og Membran AS. Profesjonelle takarbeider i Oslo og Akershus.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Navigasjon</p>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.filter((l) => l.to !== '/').map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/70 transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/personvern" className="text-sm text-white/70 transition-colors hover:text-accent">
                  Personvern
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Tjenester</p>
            <ul className="mt-4 space-y-3">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.to}>
                  <Link to={service.to} className="text-sm text-white/70 transition-colors hover:text-accent">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Kontakt</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>
                <a href={COMPANY.phoneHref} className="flex items-center gap-3 transition-colors hover:text-accent">
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={COMPANY.emailHref} className="flex items-center gap-3 transition-colors hover:text-accent">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {COMPANY.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="text-xs text-white/50">
            © {COMPANY.year} {COMPANY.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
