'use client';

const items = [
  'Backend', '◆', 'Data Pipelines', '◆', 'Distributed Systems', '◆', 'AI Agents', '◆',
  'Quantitative Research', '◆', 'NYU Tandon', '◆', 'Python · Scala · TypeScript', '◆',
  'React · Next.js · Flask', '◆', 'BigQuery · GCP · AWS', '◆',
];

export default function Marquee() {
  return (
    <div className="border-y border-white/5 py-6 overflow-hidden bg-ink relative">
      <div className="marquee-track animate-marquee">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`font-display text-3xl md:text-5xl ${
              item === '◆' ? 'text-ember text-xl md:text-2xl' : 'text-cream/60 italic'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
