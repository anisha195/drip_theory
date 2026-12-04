import { lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

const RackStage = lazy(() => import('./rack/RackStage.jsx'));

export default function Hero({ data, rack, products, themes, onAdd }) {
  const reduce = useReducedMotion();

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden pb-12 pt-32">
      <motion.div
        aria-hidden="true"
        className="absolute -left-24 -top-24 -z-10 h-[28rem] w-[28rem] bg-deco1 blur-3xl"
        style={{ borderRadius: '40% 60% 55% 45% / 50% 40% 60% 50%' }}
        animate={reduce ? {} : { rotate: [0, 90, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-fg/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em]">
          {data.eyebrow}
        </p>
        <h1 id="hero-heading" className="font-display text-5xl uppercase leading-[0.95] md:text-7xl">
          {data.headline}
        </h1>
        <p className="mt-6 max-w-xl text-lg">{data.supporting}</p>
        <div className="mt-8">
          <a href="#rack" className="group inline-flex items-center gap-3 rounded-full bg-fg px-8 py-4 font-semibold text-bg">
            {data.cta}
            <ArrowDown className="h-5 w-5 transition-transform group-hover:translate-y-1" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div id="rack" className="relative mt-12">
        <Suspense fallback={<div className="flex h-[70vh] min-h-[460px] items-center justify-center">Loading the 3D rack...</div>}>
          <RackStage data={rack} products={products} themes={themes} onAdd={onAdd} />
        </Suspense>
      </div>
    </section>
  );
}
