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
  darkText?: boolean;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, lead, breadcrumbLabel, image, imageAlt = '', darkText = false, children }: PageHeaderProps) {
  return (
    <section className={`relative overflow-hidden bg-navy-800 ${darkText ? 'text-navy-900' : 'text-white'}`}>
      {image && (
        <img
          src={image}
          alt={imageAlt}
          loading="eager"
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />
      )}
      {image && darkText && (
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 z-0 w-full bg-gradient-to-r from-white/95 via-white/85 to-transparent sm:w-4/5 lg:w-3/4"
        />
      )}
      <div className="container-page relative z-10 py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className={`mb-4 text-xs ${darkText ? 'text-slate-700' : 'text-slate-300'}`}>
          <ol className="flex items-center gap-1">
            <li>
              <Link to="/" className={`${darkText ? 'hover:text-teal-800' : 'hover:text-white'} hover:underline underline-offset-2`}>
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className={`font-semibold ${darkText ? 'text-navy-900' : 'text-white'}`}>
              {breadcrumbLabel ?? title}
            </li>
          </ol>
        </nav>
        {eyebrow && <p className={`eyebrow ${darkText ? 'text-teal-800' : 'text-teal-400'}`}>{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
        {lead && <p className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${darkText ? 'text-slate-800' : 'text-slate-200'}`}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}
