import Countdown from './Countdown.jsx';
import useFetch from '../hooks/useFetch.js';

function Skeleton() {
  return (
    <ul className="grid gap-6 md:grid-cols-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <li key={i} className="h-44 animate-pulse rounded-3xl bg-deco1" />
      ))}
    </ul>
  );
}

export default function LiveDrops({ data }) {
  const { status, data: drops, error, retry } = useFetch(data.dataUrl);

  let body;
  if (status === 'loading') {
    body = (
      <>
        <p className="sr-only" role="status">{data.loading}</p>
        <Skeleton />
      </>
    );
  } else if (status === 'error') {
    body = (
      <div role="alert" className="rounded-3xl bg-deco1 p-8">
        <p className="font-semibold">{data.errorTitle}</p>
        <p className="mt-2 text-sm opacity-80">{error}</p>
        <button
          type="button"
          onClick={retry}
          className="mt-5 rounded-full bg-accent px-6 py-3 font-semibold text-white transition-transform hover:scale-105"
        >
          {data.retry}
        </button>
      </div>
    );
  } else if (!drops || drops.length === 0) {
    body = <p className="rounded-3xl bg-deco1 p-8">{data.empty}</p>;
  } else {
    body = (
      <ul className="grid gap-6 md:grid-cols-3">
        {drops.map((drop) => (
          <li key={drop.id} className="flex flex-col justify-between rounded-3xl bg-deco1 p-6">
            {drop.image && (
              <img src={drop.image} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="mb-5 aspect-[4/5] w-full rounded-2xl object-cover" />
            )}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest">
                {data.statusLabels[drop.status] ?? drop.status}
                {drop.status === 'upcoming' && drop.stock > 0 && <span> · {drop.stock} pieces</span>}
              </p>
              <h3 className="mt-2 font-display text-3xl uppercase leading-none">{drop.name}</h3>
            </div>
            {drop.status === 'upcoming' && (
              <p className="mt-6 text-lg">
                <span className="sr-only">Drops in </span>
                <Countdown target={drop.dropsAt} />
              </p>
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section id="drops" aria-labelledby="drops-heading" className="mx-auto max-w-7xl px-6 py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.25em]">{data.eyebrow}</p>
      <h2 id="drops-heading" className="mt-3 font-display text-5xl uppercase leading-none md:text-7xl">
        {data.heading}
      </h2>
      <div className="mt-12" aria-busy={status === 'loading'}>
        {body}
      </div>
    </section>
  );
}
