import type { ReactNode } from 'react';

export function PageHeader({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <header className="pb-10 pt-12 sm:pt-16">
      <h1 className="text-3xl sm:text-4xl">{title}</h1>
      <p className="mt-4 max-w-[640px] text-muted">{intro}</p>
      {children}
    </header>
  );
}
