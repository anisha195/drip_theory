import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ data, brandName, links }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('ok');
      setEmail('');
    } else {
      setStatus('error');
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-fg px-6 pb-10 pt-20 text-bg">
      {data.image && (
        <img src={data.image.src} alt="" aria-hidden="true" loading="lazy" referrerPolicy="no-referrer" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20" />
      )}
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="max-w-md text-lg">{data.tagline}</p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                {data.newsletterLabel}
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus(null);
                }}
                placeholder={data.newsletterPlaceholder}
                autoComplete="email"
                className="flex-1 rounded-full bg-bg/10 px-6 py-4 text-bg ring-1 ring-bg/30 placeholder:text-bg/60 focus:outline-none focus:ring-2 focus:ring-bg"
              />
              <button type="submit" className="rounded-full bg-accent px-8 py-4 font-semibold text-white transition-transform hover:scale-105">
                {data.newsletterButton}
              </button>
            </form>
            <p role="status" className="mt-3 min-h-[1.5rem] text-sm">
              {status === 'ok' && data.newsletterSuccess}
              {status === 'error' && data.newsletterError}
            </p>

            <address className="mt-10 space-y-3 not-italic">
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5" aria-hidden="true" />
                <a href={`mailto:${data.contact.email}`} className="underline-offset-4 hover:underline">{data.contact.email}</a>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5" aria-hidden="true" />
                <a href={`tel:${data.contact.phone.replace(/\s/g, '')}`} className="underline-offset-4 hover:underline">{data.contact.phone}</a>
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5" aria-hidden="true" />
                {data.contact.note}
              </p>
            </address>
          </div>

          <nav aria-label="Footer" className="flex gap-16 md:justify-end">
            <ul className="space-y-3 text-sm font-semibold uppercase tracking-widest">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="underline-offset-4 hover:underline">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap" aria-hidden="true">
          {[...brandName].map((char, i) => (
            <motion.span
              key={i}
              whileHover={{ y: -12, rotate: i % 2 ? 6 : -6 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              className="inline-block cursor-default font-display text-[15vw] uppercase leading-none"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </div>
        <p className="sr-only">{brandName}</p>

        <p className="mt-10 text-sm opacity-80">{data.legal}</p>
      </div>
    </footer>
  );
}
