import type { ReactNode } from 'react';
import { FadeUp } from '@/components/Animated';

interface PageHeroProps {
  label: string;
  title: string;
  children?: ReactNode;
}

export default function PageHero({ label, title, children }: PageHeroProps) {
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-8 lg:pb-28 lg:pt-32">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{label}</p>
          <div className="mt-4 h-px w-16 bg-accent" />
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {children && <div className="mt-6 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">{children}</div>}
        </FadeUp>
      </div>
    </section>
  );
}
