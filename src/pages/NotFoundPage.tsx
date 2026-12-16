import { Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';

export function NotFoundPage() {
  useSeo({
    title: 'Page Not Found',
    description: 'The page you were looking for could not be found. Browse BrightWest Case Management services or contact our team.',
  });

  return (
    <section className="container-page flex flex-col items-center py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-3xl font-bold text-navy-800 sm:text-4xl">We couldn’t find that page</h1>
      <p className="mt-4 max-w-md leading-relaxed text-slate-600">
        The link may be out of date. Try our home page, browse our services, or call us on +61 420 340 127.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
        <a href="tel:+61420340127" className="btn-secondary">
          <Phone className="h-4 w-4" /> +61 420 340 127
        </a>
      </div>
    </section>
  );
}
