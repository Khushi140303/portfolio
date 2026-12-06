'use client';

const items = [
  'Backend', '◆', 'Data Pipelines', '◆', 'Distributed Systems', '◆', 'AI Agents', '◆',
  'Quantitative Research', '◆', 'NYU Tandon', '◆', 'Python · Scala · TypeScript', '◆',
  'React · Next.js · Flask', '◆', 'BigQuery · GCP · AWS', '◆',
];

export default function Marquee() {
  return (
    <div className="border-y border-white/5 py-3 md:py-4 overflow-hidden bg-ink relative">
      <div className="marquee-track animate-marquee">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`font-sans font-medium text-base md:text-2xl ${
              item === '◆' ? 'text-ember/70 !text-[10px] md:!text-xs' : 'text-cream/45'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
