'use client';

/*
  Lightweight synthwave backdrop for phones: the same striped sun and neon
  grid as the 3D hero, drawn in plain CSS so it costs almost no battery.
*/
export default function StaticSynthwave() {
  return (
    <div className="absolute inset-0 -z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute left-1/2 top-[22%] -translate-x-1/2 w-[70vw] h-[70vw] max-w-[420px] max-h-[420px] rounded-full"
        style={{
          background:
            'repeating-linear-gradient(to bottom, transparent 0 58%, #06060a 58% 61%, transparent 61% 66%, #06060a 66% 70%, transparent 70% 75%, #06060a 75% 80%, transparent 80% 86%, #06060a 86% 92%, transparent 92%), linear-gradient(#22d3ff, #ff2bd6)',
          boxShadow: '0 0 60px rgba(255, 43, 214, 0.45)',
        }}
      />
      <div
        className="absolute inset-x-[-50%] bottom-0 h-[45%] synth-floor"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,43,214,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,255,0.7) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          transform: 'perspective(300px) rotateX(60deg)',
          transformOrigin: 'bottom',
          maskImage: 'linear-gradient(to top, black 30%, transparent)',
          WebkitMaskImage: 'linear-gradient(to top, black 30%, transparent)',
        }}
      />
    </div>
  );
}
