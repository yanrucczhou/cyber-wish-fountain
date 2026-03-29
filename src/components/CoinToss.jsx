import { motion, AnimatePresence } from 'framer-motion'

// Animated coin arc from hand to fountain water
export default function CoinToss({ active, category, onComplete }) {
  const coinColor = {
    wealth: '#FFD700',
    love: '#E8A0B0',
    luck: '#5CDB95',
    default: '#D4AF6A',
  }[category] || '#D4AF6A'

  const glowColor = {
    wealth: 'rgba(255,215,0,0.8)',
    love: 'rgba(232,160,176,0.8)',
    luck: 'rgba(92,219,149,0.8)',
    default: 'rgba(212,175,106,0.8)',
  }[category] || 'rgba(212,175,106,0.8)'

  return (
    <AnimatePresence>
      {active && (
        <>
          {/* Trail arc */}
          <motion.svg
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.8, 0] }}
            transition={{ duration: 1.6, times: [0, 0.1, 0.7, 1] }}
            onAnimationComplete={onComplete}
          >
            <defs>
              <linearGradient id="trailGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="60%" stopColor={coinColor} stopOpacity="0.4" />
                <stop offset="100%" stopColor={coinColor} stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <motion.path
              d="M 50% 90% Q 35% 30% 50% 55%"
              fill="none"
              stroke={`url(#trailGrad)`}
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
          </motion.svg>

          {/* The coin itself */}
          <motion.div
            className="absolute z-20 pointer-events-none flex items-center justify-center rounded-full"
            style={{
              width: 28,
              height: 28,
              left: 'calc(50% - 14px)',
              bottom: '8%',
              background: `radial-gradient(circle at 35% 35%, #FFF3A0, ${coinColor}, #8B7500)`,
              boxShadow: `0 0 16px ${glowColor}, 0 0 30px ${glowColor}`,
            }}
            initial={{ x: 0, y: 0, scale: 1, rotateY: 0 }}
            animate={{
              x: [0, -80, -20, 0],
              y: [0, -200, -280, -320],
              scale: [1, 1.3, 0.8, 0.3],
              rotateY: [0, 360, 720, 1080],
            }}
            transition={{ duration: 1.4, ease: [0.2, 0, 0.8, 1] }}
          >
            <span style={{ fontFamily: 'serif', fontSize: 14, color: '#8B7500', fontWeight: 'bold' }}>✦</span>
          </motion.div>

          {/* Splash impact flash */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              left: '50%',
              top: '54%',
              transform: 'translate(-50%, -50%)',
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: coinColor,
              boxShadow: `0 0 30px ${glowColor}`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 0, 5, 8], opacity: [0, 0, 0.8, 0] }}
            transition={{ duration: 1.4, times: [0, 0.75, 0.85, 1] }}
          />

          {/* Ripple rings from splash */}
          {[0, 0.1, 0.2].map((delay, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none z-20"
              style={{
                left: '50%',
                top: '55%',
                transform: 'translate(-50%, -50%)',
                width: 20,
                height: 10,
                borderRadius: '50%',
                border: `1.5px solid ${coinColor}`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 0, 8], opacity: [0, 0.7, 0] }}
              transition={{ duration: 1.6, delay: 0.9 + delay, times: [0, 0.2, 1] }}
            />
          ))}
        </>
      )}
    </AnimatePresence>
  )
}
