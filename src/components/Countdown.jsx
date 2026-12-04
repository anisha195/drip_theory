import { useEffect, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');

export function getTimeLeft(target, now) {
  const diff = Math.max(0, new Date(target).getTime() - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  };
}

export default function Countdown({ target }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const t = getTimeLeft(target, now);
  if (t.done) return <span>Dropping now</span>;

  return (
    <time dateTime={target} className="font-mono tabular-nums">
      {t.days}d {pad(t.hours)}:{pad(t.minutes)}:{pad(t.seconds)}
    </time>
  );
}
