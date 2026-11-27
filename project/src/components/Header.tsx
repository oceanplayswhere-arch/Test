import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '@/content/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (to: string) =>
    to === '/' ? window.location.pathname === '/' : window.location.pathname.startsWith(to);

  return (
    <header className="sticky top-0 z-50 bg-primary text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="font-display text-2xl font-bold tracking-wide text-white" aria-label="Taklink – forsiden">
          Taklink
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hovedmeny">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-accent ${
                isActive(link.to) ? 'text-accent' : 'text-white/85'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/kontakt"
            className="inline-flex items-center bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            Be om tilbud
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center p-2 text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Lukk meny' : 'Åpne meny'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-x-0 top-16 z-50 border-t border-white/10 bg-primary lg:hidden">
          <nav className="flex flex-col px-6 py-6" aria-label="Mobilmeny">
            {NAV_LINKS.map((link) => (
              <button
                key={link.to}
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigate(link.to);
                }}
                className={`border-b border-white/10 py-4 text-left text-base font-medium transition-colors ${
                  isActive(link.to) ? 'text-accent' : 'text-white/85'
                }`}
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/kontakt"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Be om tilbud
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
