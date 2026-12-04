import { motion } from 'motion/react';
import { Sparkles, Instagram, Music2, Pin } from 'lucide-react';

const SOCIAL_ICONS = { Instagram, TikTok: Music2, Pinterest: Pin };

export default function BrandStory({ data }) {
  const headingWords = data.heading.split(' ');
  const marqueeItems = [...data.marquee, ...data.marquee];

  return (
    <>
      <div className="overflow-hidden border-y border-fg/20 py-6" aria-hidden="true">
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-display text-5xl uppercase md:text-7xl">
          {marqueeItems.map((item, i) => (
            <span key={i} className="flex items-center gap-12">
              {item}
              <Sparkles className="h-8 w-8" />
            </span>
          ))}
        </div>
      </div>

      <section id="about" aria-labelledby="about-heading" className="relative overflow-hidden px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em]">{data.eyebrow}</p>

          <h2 id="about-heading" className="mt-4 font-display text-[12vw] uppercase leading-[0.9] md:text-[8vw]">
            {headingWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 60, rotate: 4 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ delay: i * 0.08, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                className="mr-[0.2em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h2>

          {data.lookbook && (
            <ul className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4" aria-label="Lookbook">
              {data.lookbook.map((img, i) => (
                <motion.li
                  key={img.src}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                  className={`overflow-hidden rounded-3xl ${i % 2 ? 'md:mt-12' : ''}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </motion.li>
              ))}
            </ul>
          )}

          <div className="mt-16 grid gap-12 md:grid-cols-12">
            <div className="space-y-6 md:col-span-7">
              {data.manifesto.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="text-lg md:text-xl"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <div className="relative md:col-span-4 md:col-start-9">
              <ul className="space-y-4">
                {data.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.platform] ?? Sparkles;
                  return (
                    <li key={social.platform}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.platform}, ${social.handle}`}
                        className="flex items-start gap-4 rounded-2xl bg-deco1 p-5 transition-transform hover:-translate-y-1"
                      >
                        <Icon className="mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
                        <span>
                          <span className="block font-semibold">
                            {social.platform} <span className="font-normal opacity-70">{social.handle}</span>
                          </span>
                          <span className="mt-1 block text-sm">{social.caption}</span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="pointer-events-none mt-8 flex flex-col items-start gap-3" aria-hidden="true">
                {data.stickers.map((sticker, i) => (
                  <motion.span
                    key={sticker}
                    animate={{ rotate: [i * 6 - 6, i * 6 + 6, i * 6 - 6] }}
                    transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut' }}
                    className={`block w-fit rounded-full bg-accent px-4 py-2 text-xs font-bold uppercase tracking-widest text-white ${i % 2 ? 'ml-10' : ''}`}
                  >
                    {sticker}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
