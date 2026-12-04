import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  useScroll,
  useVelocity,
} from 'motion/react';
import { ArrowDown } from 'lucide-react';
import Garment from './Garment.jsx';
import Magnetic from './Magnetic.jsx';

// Straight rope across the top of the hero
const ROPE_D = 'M0 20 L1000 20';

function HangingTee({ product, color, index, count, sway }) {
  const t = (index + 0.5) / count;
  const dir = index % 2 ? 1 : -1;
  // Each tee swings a little differently
  const rotate = useTransform(sway, (v) => v * dir * (0.7 + (index % 3) * 0.2));

  return (
    <div className="absolute -translate-x-1/2" style={{ left: `${t * 100}%`, top: '20px' }}>
      <motion.div style={{ rotate, transformOrigin: '50% 0%' }} className="flex w-24 flex-col items-center lg:w-32">
        <span className="h-2.5 w-2.5 rounded-full bg-fg" aria-hidden="true" />
        <Garment shape={product.shape} src={product.image} color={color} className="mt-1 h-auto w-full drop-shadow-xl" />
      </motion.div>
    </div>
  );
}

function ClothesLine({ ids, products, theme, reduce }) {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  // Scroll speed becomes a small sway angle; the spring settles back upright
  const target = useTransform(velocity, [-2000, 0, 2000], [-8, 0, 8]);
  const spring = useSpring(target, { stiffness: 120, damping: 7, mass: 0.6 });
  const still = useMotionValue(0);
  const sway = reduce ? still : spring;

  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const colours = [theme.accent, theme.deco2, theme.fg];

  return (
    <div className="pointer-events-none absolute inset-x-0 top-24 hidden h-[300px] md:block" aria-hidden="true">
      <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[120px] w-full overflow-visible">
        <path d={ROPE_D} fill="none" stroke={theme.fg} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {items.map((product, i) => (
        <HangingTee
          key={`${product.id}-${i}`}
          product={product}
          color={colours[i % colours.length]}
          index={i}
          count={items.length}
          sway={sway}
        />
      ))}
    </div>
  );
}

export default function Hero({ data, theme, products }) {
  const reduce = useReducedMotion();
  const words = data.headline.split(' ');

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate min-h-[100svh] overflow-hidden pb-16 pt-32">
      <motion.div
        aria-hidden="true"
        className="absolute -left-24 -top-24 -z-10 h-[28rem] w-[28rem] bg-deco1 blur-3xl"
        style={{ borderRadius: '40% 60% 55% 45% / 50% 40% 60% 50%' }}
        animate={reduce ? {} : { rotate: [0, 90, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-32 right-0 -z-10 h-[32rem] w-[32rem] bg-deco2 opacity-60 blur-3xl"
        style={{ borderRadius: '55% 45% 40% 60% / 60% 50% 50% 40%' }}
        animate={reduce ? {} : { rotate: [0, -60, 0], x: [0, -40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <ClothesLine ids={data.hangingIds ?? []} products={products} theme={theme} reduce={reduce} />

      <div className="relative mx-auto flex max-w-7xl flex-col px-6">
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-fg/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em]">
          {data.eyebrow}
        </p>

        <h1 id="hero-heading" className="font-display text-[17vw] uppercase leading-[0.86] tracking-tight md:text-[11vw]">
          <span className="sr-only">{data.headline}</span>
          {words.map((word, wi) => (
            <span key={wi} aria-hidden="true" className="mr-[0.22em] inline-block whitespace-nowrap">
              {[...word].map((char, ci) => (
                <span key={ci} className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.15 + (wi * 6 + ci) * 0.035, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    {char}
                  </motion.span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p className="mt-8 max-w-xl text-lg md:text-xl">{data.supporting}</p>

        <div className="mt-10">
          <Magnetic>
            <a href="#playground" className="group inline-flex items-center gap-3 rounded-full bg-fg px-8 py-4 font-semibold text-bg">
              {data.cta}
              <ArrowDown className="h-5 w-5 transition-transform group-hover:translate-y-1" aria-hidden="true" />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}