import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  breadcrumbLabel?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, lead, breadcrumbLabel, image, imageAlt = '', children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-navy-800 text-white">
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-800/70 to-navy-800/40" />
        </>
      )}
      <div className="container-page relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-300">
          <ol className="flex items-center gap-1">
            <li>
              <Link to="/" className="hover:text-white hover:underline underline-offset-2">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="font-semibold text-white">
              {breadcrumbLabel ?? title}
            </li>
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow text-teal-400">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
