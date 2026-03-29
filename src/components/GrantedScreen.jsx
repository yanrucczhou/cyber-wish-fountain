import { motion, AnimatePresence } from 'framer-motion'

const CATEGORY_RESPONSES = {
  wealth: {
    title: 'The Fountain of Gold Answers',
    lines: [
      'The waters shimmer with golden light.',
      'Ancient coins stir in the depths.',
      'Abundance flows toward you.',
    ],
    color: '#D4AF6A',
    glow: 'rgba(212,175,106,0.5)',
    symbol: '◈',
  },
  love: {
    title: 'The Fountain of Hearts Answers',
    lines: [
      'Rose petals drift across the surface.',
      'The waters blush with warmth.',
      'Love is already on its way to you.',
    ],
    color: '#E8A0B0',
    glow: 'rgba(232,160,176,0.5)',
    symbol: '◇',
  },
  luck: {
    title: 'The Fountain of Fortune Answers',
    lines: [
      'Four-leaf clovers rise from the deep.',
      'The stars align in your favour.',
      'Luck bends its arc toward you.',
    ],
    color: '#5CDB95',
    glow: 'rgba(92,219,149,0.5)',
    symbol: '◉',
  },
  default: {
    title: 'The Fountain Answers',
    lines: [
      'The ancient waters have heard you.',
      'Something stirs in the depths.',
      'Your wish drifts into the universe.',
    ],
    color: '#A5BC91',
    glow: 'rgba(165,188,145,0.5)',
    symbol: '◌',
  },
}

export default function GrantedScreen({ visible, wish, category, onReset }) {
  const info = CATEGORY_RESPONSES[category] || CATEGORY_RESPONSES.default

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="absolute inset-0 z-40 flex flex-col items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Backdrop blur overlay */}
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.7) 100%)', backdropFilter: 'blur(2px)' }}
          />

          {/* Glow orb behind panel */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 300,
              height: 300,
              background: `radial-gradient(circle, ${info.glow} 0%, transparent 70%)`,
              filter: 'blur(40px)',
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Main granted card */}
          <motion.div
            className="relative w-full max-w-sm"
            initial={{ y: 30, scale: 0.95 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          >
            {/* Corner ornaments */}
            {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
              <div key={i} className={`absolute ${pos} w-5 h-5 pointer-events-none`}>
                <svg viewBox="0 0 20 20" className="w-full h-full">
                  {i === 0 && <><line x1="0" y1="0" x2="10" y2="0" stroke={info.color} strokeWidth="1.5" opacity="0.6"/><line x1="0" y1="0" x2="0" y2="10" stroke={info.color} strokeWidth="1.5" opacity="0.6"/></>}
                  {i === 1 && <><line x1="20" y1="0" x2="10" y2="0" stroke={info.color} strokeWidth="1.5" opacity="0.6"/><line x1="20" y1="0" x2="20" y2="10" stroke={info.color} strokeWidth="1.5" opacity="0.6"/></>}
                  {i === 2 && <><line x1="0" y1="20" x2="10" y2="20" stroke={info.color} strokeWidth="1.5" opacity="0.6"/><line x1="0" y1="20" x2="0" y2="10" stroke={info.color} strokeWidth="1.5" opacity="0.6"/></>}
                  {i === 3 && <><line x1="20" y1="20" x2="10" y2="20" stroke={info.color} strokeWidth="1.5" opacity="0.6"/><line x1="20" y1="20" x2="20" y2="10" stroke={info.color} strokeWidth="1.5" opacity="0.6"/></>}
                </svg>
              </div>
            ))}

            <div
              className="relative rounded-sm px-7 py-8"
              style={{
                background: 'linear-gradient(135deg, rgba(14,12,10,0.95) 0%, rgba(20,16,12,0.92) 100%)',
                border: `1px solid ${info.color}40`,
                boxShadow: `0 0 50px rgba(0,0,0,0.9), 0 0 20px ${info.glow}`,
              }}
            >
              {/* Symbol */}
              <motion.div
                className="text-center mb-4"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                style={{ color: info.color, fontSize: 32, textShadow: `0 0 20px ${info.glow}` }}
              >
                {info.symbol}
              </motion.div>

              {/* Title */}
              <h2
                className="text-center font-baroque italic mb-3"
                style={{
                  fontSize: 18,
                  fontWeight: 300,
                  color: info.color,
                  letterSpacing: '0.05em',
                  textShadow: `0 0 15px ${info.glow}`,
                }}
              >
                {info.title}
              </h2>

              {/* Divider */}
              <div className="flex items-center gap-2 mb-5">
                <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, transparent, ${info.color}40)` }} />
                <div className="w-1 h-1 rounded-full" style={{ background: info.color, opacity: 0.5 }} />
                <div className="flex-1 h-px" style={{ background: `linear-gradient(270deg, transparent, ${info.color}40)` }} />
              </div>

              {/* Wish echo */}
              <div
                className="text-center mb-5 px-2 py-3 rounded-sm font-baroque italic"
                style={{
                  background: `${info.color}08`,
                  border: `1px solid ${info.color}15`,
                  color: 'rgba(237,232,224,0.7)',
                  fontSize: 15,
                  lineHeight: 1.7,
                  fontStyle: 'italic',
                  fontFamily: 'var(--font-baroque)',
                }}
              >
                "{wish}"
              </div>

              {/* Response lines */}
              <div className="space-y-2 mb-6">
                {info.lines.map((line, i) => (
                  <motion.p
                    key={i}
                    className="text-center font-baroque"
                    style={{
                      fontSize: 14,
                      color: 'rgba(237,232,224,0.6)',
                      fontStyle: 'italic',
                      letterSpacing: '0.03em',
                    }}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.2 }}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              {/* Reset button */}
              <motion.button
                onClick={onReset}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3 rounded-sm font-cyber"
                style={{
                  background: `${info.color}12`,
                  border: `1px solid ${info.color}35`,
                  color: info.color,
                  fontSize: 10,
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Make Another Wish
              </motion.button>
            </div>
          </motion.div>

          {/* Floating wish orbs */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none rounded-full"
              style={{
                width: 4 + Math.random() * 6,
                height: 4 + Math.random() * 6,
                background: info.color,
                boxShadow: `0 0 10px ${info.glow}`,
                left: `${15 + Math.random() * 70}%`,
                top: `${20 + Math.random() * 60}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                delay: Math.random() * 2,
                repeat: Infinity,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
