import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Garment from './Garment.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Editorial({ data, productsById, theme }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.utils.toArray('.ed-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
        );
      });

      gsap.utils.toArray('.ed-parallax').forEach((el) => {
        gsap.to(el, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      gsap.utils.toArray('.ed-text').forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
      });
    },
    { scope: ref }
  );

  return (
    <section id="editorial" aria-labelledby="editorial-heading" ref={ref} className="relative mx-auto max-w-7xl px-6 py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.25em]">{data.eyebrow}</p>
      <h2 id="editorial-heading" className="mt-3 max-w-4xl font-display text-5xl uppercase leading-none md:text-7xl">
        {data.heading}
      </h2>

      <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-y-24">
        {data.collections.map((collection) => {
          const items = collection.productIds.map((id) => productsById[id]).filter(Boolean);
          const [lead, second] = items;

          return (
            <article key={collection.title} className={`ed-text group relative ${collection.layout}`}>
              <div className="ed-reveal relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-deco1">
                <div className="ed-parallax absolute inset-0 scale-110">
                  {collection.image ? (
                    <img
                      src={collection.image.src}
                      alt={collection.image.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    lead && (
                      <div className="flex h-full items-center justify-center p-10">
                        <Garment shape={lead.shape} src={lead.image} alt={lead.name} color={theme.accent} className="h-full w-full drop-shadow-2xl" />
                      </div>
                    )
                  )}
                </div>
                {second && (
                  <div className="absolute -bottom-6 -right-4 w-1/2 -rotate-12 transition-transform duration-500 group-hover:-rotate-6">
                    <Garment shape={second.shape} src={second.image} alt={second.name} color={theme.deco2} className="h-auto w-full drop-shadow-2xl" />
                  </div>
                )}
              </div>

              <h3 className="mt-6 font-display text-4xl uppercase">{collection.title}</h3>
              <p className="mt-2 max-w-md">{collection.description}</p>

              <ul className="max-h-0 space-y-1 overflow-hidden text-sm font-semibold transition-all duration-500 group-hover:mt-4 group-hover:max-h-40 group-focus-within:mt-4 group-focus-within:max-h-40">
                {items.map((item) => (
                  <li key={item.id}>
                    <a href="#playground" className="underline-offset-4 hover:underline focus-visible:underline">
                      {item.name}, ₹{item.price}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
