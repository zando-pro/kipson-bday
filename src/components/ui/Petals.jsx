import { motion } from 'framer-motion';

// Fixed positions so the layout is the same on every visit.
const ITEMS = [
  { type: 'petal', left: '6%', top: '18%', size: 22, delay: 0, dur: 7 },
  { type: 'sparkle', left: '14%', top: '72%', size: 16, delay: 1.2, dur: 5 },
  { type: 'heart', left: '24%', top: '36%', size: 14, delay: 0.6, dur: 6 },
  { type: 'petal', left: '38%', top: '84%', size: 18, delay: 2, dur: 8 },
  { type: 'sparkle', left: '46%', top: '12%', size: 12, delay: 0.3, dur: 4.5 },
  { type: 'petal', left: '58%', top: '62%', size: 16, delay: 1.6, dur: 7.5 },
  { type: 'heart', left: '66%', top: '20%', size: 18, delay: 2.4, dur: 6.5 },
  { type: 'sparkle', left: '78%', top: '80%', size: 14, delay: 0.9, dur: 5.5 },
  { type: 'petal', left: '88%', top: '30%', size: 24, delay: 1.1, dur: 8.5 },
  { type: 'sparkle', left: '93%', top: '58%', size: 10, delay: 2.8, dur: 4 },
];

function Shape({ type, size }) {
  if (type === 'sparkle') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="white">
        <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
      </svg>
    );
  }
  if (type === 'heart') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#FFD1E8">
        <path d="M12 21s-9-5.4-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.6-9 12-9 12z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 20 28" fill="#FFC2E0">
      <path d="M10 0C16 6 20 13 10 28 0 13 4 6 10 0z" opacity="0.85" />
    </svg>
  );
}

/** Floating petals, hearts and sparkles for the hero background. */
export default function Petals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {ITEMS.map((it, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: it.left, top: it.top }}
          animate={{
            y: [0, -18, 0],
            rotate: it.type === 'petal' ? [0, 25, -10, 0] : [0, 0],
            opacity: it.type === 'sparkle' ? [0.3, 1, 0.3] : [0.55, 0.9, 0.55],
          }}
          transition={{ duration: it.dur, delay: it.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Shape type={it.type} size={it.size} />
        </motion.div>
      ))}
    </div>
  );
}
