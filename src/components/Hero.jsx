import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import Garment from './Garment.jsx';
import Magnetic from './Magnetic.jsx';

const SLOTS = [
  'top-[14%] left-[4%] w-44 -rotate-12',
  'top-[20%] right-[5%] w-52 rotate-12',
  'bottom-[10%] left-[14%] w-40 rotate-6',
  'bottom-[12%] right-[12%] w-48 -rotate-6',
];

function FloatingGarment({ product, color, slot, depth, mx, my, delay, reduce }) {
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [-40 * depth, 40 * depth]), { stiffness: 60, damping: 18 });
  const y = useSpring(useTransform(my, [-0.5, 0.5], [-30 * depth, 30 * depth]), { stiffness: 60, damping: 18 });
  const dur = product.float?.duration ?? 5;
  const dist = product.float?.distance ?? 14;

  return (
    <motion.div
      style={{ x, y }}
      className={`absolute ${slot}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.6 + delay }}
    >
      <motion.div animate={reduce ? {} : { y: [0, -dist, 0] }} transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}>
        <Garment shape={product.shape} src={product.image} color={color} className="h-auto w-full drop-shadow-[0_25px_30px_rgba(0,0,0,0.25)]" />
      </motion.div>
    </motion.div>
  );
}

export default function Hero({ data, theme, products }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  useEffect(() => {
    if (reduce) return;
    const move = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [reduce, mx, my]);

  const imgY = useTransform(my, [-0.5, 0.5], [-18, 18]);
  const floaters = data.floaterIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);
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

      {data.image && (
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute bottom-10 right-[6%] hidden h-[46vh] w-[30%] overflow-hidden rounded-[3rem] md:block"
        >
          <motion.img
            src={data.image.src}
            alt={data.image.alt}
            fetchPriority="high"
            referrerPolicy="no-referrer"
            style={{ y: imgY }}
            className="h-[120%] w-full object-cover"
          />
        </motion.div>
      )}

      <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
        {floaters.map((product, i) => (
          <FloatingGarment
            key={product.id}
            product={product}
            color={theme.accent}
            slot={SLOTS[i]}
            depth={i % 2 ? 0.6 : 1}
            mx={mx}
            my={my}
            delay={i * 0.4}
            reduce={reduce}
          />
        ))}
      </div>
    </section>
  );
}
