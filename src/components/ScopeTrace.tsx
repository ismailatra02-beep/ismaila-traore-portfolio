import { motion, useReducedMotion } from 'motion/react';

const WIDTH = 1200;
const HEIGHT = 84;
const HIGH = 20;
const LOW = 64;
const MID = 42;

// Square wave (digital / PWM) that turns into a sine (analog): firmware meets hardware.
function buildTrace(): string {
  const parts: string[] = [`M0 ${LOW}`];
  let x = 0;
  const duties = [0.3, 0.5, 0.7, 0.5, 0.3, 0.5, 0.7];
  const period = 64;
  for (const duty of duties) {
    const rise = x + period * (1 - duty);
    parts.push(`L${rise.toFixed(1)} ${LOW}`, `L${rise.toFixed(1)} ${HIGH}`);
    x += period;
    parts.push(`L${x.toFixed(1)} ${HIGH}`, `L${x.toFixed(1)} ${LOW}`);
  }
  // smooth handover from the last low level to the sine
  const start = x;
  parts.push(`C${(start + 30).toFixed(1)} ${LOW} ${(start + 40).toFixed(1)} ${MID} ${(start + 60).toFixed(1)} ${MID}`);
  const sineStart = start + 60;
  const sinePeriod = 150;
  for (let px = sineStart; px <= WIDTH; px += 4) {
    const y = MID - 22 * Math.sin(((px - sineStart) / sinePeriod) * Math.PI * 2);
    parts.push(`L${px.toFixed(1)} ${y.toFixed(1)}`);
  }
  return parts.join(' ');
}

const TRACE = buildTrace();

export function ScopeTrace() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#1E293B] bg-[#080B12]/80" aria-hidden="true">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="block h-16 w-full sm:h-20">
        <defs>
          <pattern id="scope-grid" width="40" height="21" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V21" fill="none" stroke="#1E293B" strokeWidth="1" />
          </pattern>
          <linearGradient id="scope-fade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#168FFF" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
          <filter id="scope-glow" x="-5%" y="-50%" width="110%" height="200%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        <rect width={WIDTH} height={HEIGHT} fill="url(#scope-grid)" opacity="0.7" />
        <line x1="0" x2={WIDTH} y1={MID} y2={MID} stroke="#1E3A5F" strokeWidth="1" strokeDasharray="4 6" />

        {reduceMotion ? (
          <path d={TRACE} fill="none" stroke="url(#scope-fade)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        ) : (
          <>
            <motion.path
              d={TRACE}
              fill="none"
              stroke="url(#scope-fade)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.6 }}
            />
            {/* bright "beam" sweeping along the trace */}
            <path
              d={TRACE}
              pathLength={1000}
              fill="none"
              stroke="#E0F7FF"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              filter="url(#scope-glow)"
              className="scope-beam"
            />
          </>
        )}
      </svg>
      <div className="pointer-events-none absolute inset-x-3 top-1.5 hidden justify-between sm:flex font-mono text-[10px] uppercase tracking-widest text-[#64748B]">
        <span>CH1 · numérique</span>
        <span>analogique</span>
      </div>
    </div>
  );
}
