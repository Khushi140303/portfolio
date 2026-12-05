'use client';

/*
  Neon line-art avatar: Khushi at her laptop, long wavy hair, AirPods in,
  a mug of something hot beside her and code floating up off the screen.
  `draw` makes every stroke trace itself in, for the intro.
*/

const PINK = '#ff2bd6';
const BLUE = '#22d3ff';
const SOFT = '#ffe6fa';

const CODE = ['</>', '{ }', 'SELECT *', 'GET /jobs', '=>', 'def()', '200 OK', '[ ]'];

export default function Avatar({ draw = false, className = '' }: { draw?: boolean; className?: string }) {
  const s = (delay: number) => (draw ? { animationDelay: `${delay * 0.55}s` } : undefined);
  const stroke = draw ? 'av-draw' : '';
  return (
    <svg viewBox="0 0 400 360" className={`avatar ${className}`} role="img" aria-label="Illustration of Khushi typing on a laptop">
      <defs>
        <filter id="av-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="av-screenlight" cx="50%" cy="70%" r="60%">
          <stop offset="0%" stopColor={BLUE} stopOpacity="0.28" />
          <stop offset="100%" stopColor={BLUE} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* glow of the screen on her face */}
      <ellipse cx="200" cy="170" rx="120" ry="110" fill="url(#av-screenlight)" className="av-pulse" />

      <g filter="url(#av-glow)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* hair, back layer: long and wavy, falling past the shoulders */}
        <g className="av-hair">
          <path
            className={stroke}
            style={s(0)}
            pathLength={1}
            stroke={PINK}
            strokeWidth={3}
            d="M150 120 C140 70 175 48 205 50 C240 52 262 78 254 118 C262 140 250 158 262 178 C274 198 258 214 270 234 C278 248 266 262 272 270"
          />
          <path
            className={stroke}
            style={s(0.1)}
            pathLength={1}
            stroke={PINK}
            strokeWidth={3}
            d="M150 120 C142 142 154 160 142 180 C130 200 146 216 134 236 C126 250 138 262 130 272"
          />
          <path className={stroke} style={s(0.2)} pathLength={1} stroke={PINK} strokeWidth={2} opacity={0.7} d="M246 132 C254 156 242 172 252 196 C260 214 250 228 256 246" />
          <path className={stroke} style={s(0.25)} pathLength={1} stroke={PINK} strokeWidth={2} opacity={0.7} d="M156 132 C148 156 160 172 150 196 C142 214 152 228 146 246" />
          {/* fringe sweeping across the forehead */}
          <path className={stroke} style={s(0.3)} pathLength={1} stroke={PINK} strokeWidth={3} d="M202 54 C194 70 178 82 168 104 M202 54 C212 72 228 84 236 104" />
        </g>

        {/* face */}
        <path className={stroke} style={s(0.35)} pathLength={1} stroke={SOFT} strokeWidth={2.5} d="M166 104 C164 140 178 166 202 168 C226 166 240 140 238 104" />
        {/* eyes looking down at the screen, with a blink */}
        <g className="av-blink">
          <path stroke={SOFT} strokeWidth={2.5} d="M180 124 q8 6 16 0" />
          <path stroke={SOFT} strokeWidth={2.5} d="M208 124 q8 6 16 0" />
        </g>
        <path stroke={PINK} strokeWidth={2} d="M194 148 q8 6 16 0" />

        {/* AirPods peeking out under the hair */}
        <path stroke="#ffffff" strokeWidth={3.5} d="M163 128 v12" />
        <path stroke="#ffffff" strokeWidth={3.5} d="M241 128 v12" />

        {/* neck and shoulders */}
        <path className={stroke} style={s(0.5)} pathLength={1} stroke={SOFT} strokeWidth={2.5} d="M192 168 v14 M212 168 v14" />
        <path className={stroke} style={s(0.55)} pathLength={1} stroke={SOFT} strokeWidth={2.5} d="M120 262 C126 214 160 194 192 186 L212 186 C244 194 278 214 284 262" />

        {/* hands on the keyboard, typing */}
        <g className="av-type-l">
          <path stroke={SOFT} strokeWidth={2.5} d="M158 214 q10 -10 20 0" />
        </g>
        <g className="av-type-r">
          <path stroke={SOFT} strokeWidth={2.5} d="M222 214 q10 -10 20 0" />
        </g>

        {/* laptop: back of the lid faces us, with a glowing logo */}
        <path className={stroke} style={s(0.7)} pathLength={1} stroke={BLUE} strokeWidth={3} fill="#06060a" d="M128 216 h148 l-8 78 h-132 z" />
        <path className={stroke} style={s(0.85)} pathLength={1} stroke={BLUE} strokeWidth={3} d="M108 300 h188" />
        <path stroke={PINK} strokeWidth={2.5} d="M193 252 l9 -12 l9 12 l-9 12 z" className="av-pulse" />

        {/* mug with steam */}
        <path className={stroke} style={s(0.9)} pathLength={1} stroke={PINK} strokeWidth={3} d="M312 262 h34 v30 q0 8 -8 8 h-18 q-8 0 -8 -8 z" />
        <path className={stroke} style={s(1)} pathLength={1} stroke={PINK} strokeWidth={3} d="M346 270 q14 0 14 10 q0 10 -14 10" />
        <path className="av-steam" stroke={SOFT} strokeWidth={2} opacity={0.7} d="M322 252 q-6 -8 0 -16 q6 -8 0 -16" />
        <path className="av-steam av-steam-2" stroke={SOFT} strokeWidth={2} opacity={0.7} d="M336 252 q-6 -8 0 -16 q6 -8 0 -16" />

        {/* desk */}
        <path className={stroke} style={s(1.05)} pathLength={1} stroke={BLUE} strokeWidth={2} opacity={0.6} d="M40 300 h320" />
      </g>

      {/* code floating up off the screen */}
      <g fontFamily="var(--font-mono), monospace" fontSize="13" textAnchor="middle">
        {CODE.map((c, i) => (
          <text
            key={c}
            x={120 + ((i * 37) % 170)}
            y={200}
            fill={i % 2 ? BLUE : PINK}
            className="av-code"
            style={{ animationDelay: `${(draw ? 0.6 : 0) + i * 0.45}s` }}
          >
            {c}
          </text>
        ))}
      </g>
    </svg>
  );
}
