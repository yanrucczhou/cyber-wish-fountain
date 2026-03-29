import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CATEGORY_KEYWORDS = {
  wealth: ['money', 'rich', 'wealth', 'fortune', 'gold', 'cash', 'success', 'prosper', 'financial', 'abundance', 'earn', 'salary', 'profit', 'invest', '钱', '财', '富', '金'],
  love: ['love', 'romance', 'heart', 'partner', 'relationship', 'marry', 'soulmate', 'kiss', 'beautiful', 'lovely', 'affection', 'together', 'date', '爱', '恋', '情', '心', '婚'],
  luck: ['luck', 'lucky', 'fortune', 'chance', 'blessed', 'wish', 'dream', 'hope', 'miracle', 'magic', 'good', 'fate', '幸', '运', '福', '好', '吉'],
}

export function detectCategory(text) {
  const lower = text.toLowerCase()
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(kw => lower.includes(kw))) return cat
  }
  return 'default'
}

const CATEGORY_LABELS = {
  wealth: { label: 'Prosperity', color: '#D4AF6A', glow: 'rgba(212,175,106,0.6)', icon: '◈' },
  love: { label: 'Love', color: '#E8A0B0', glow: 'rgba(232,160,176,0.6)', icon: '◇' },
  luck: { label: 'Fortune', color: '#5CDB95', glow: 'rgba(92,219,149,0.6)', icon: '◉' },
  default: { label: 'Mystery', color: '#A5BC91', glow: 'rgba(165,188,145,0.6)', icon: '◌' },
}

export default function WishPanel({ onWish, phase }) {
  const [wish, setWish] = useState('')
  const [detectedCat, setDetectedCat] = useState(null)
  const inputRef = useRef(null)

  const handleChange = (e) => {
    const val = e.target.value
    setWish(val)
    if (val.length > 3) {
      setDetectedCat(detectCategory(val))
    } else {
      setDetectedCat(null)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!wish.trim() || phase !== 'idle') return
    onWish(wish.trim(), detectCategory(wish.trim()))
    setWish('')
    setDetectedCat(null)
  }

  const catInfo = detectedCat ? CATEGORY_LABELS[detectedCat] : null
  const isIdle = phase === 'idle'

  return (
    <motion.div
      className="relative z-30 w-full max-w-sm mx-auto px-4"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.2, 0, 0.3, 1] }}
    >
      {/* Outer decorative frame */}
      <div className="relative">
        {/* Corner ornaments */}
        {[
          'top-0 left-0',
          'top-0 right-0',
          'bottom-0 left-0',
          'bottom-0 right-0',
        ].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-4 h-4 pointer-events-none`}>
            <svg viewBox="0 0 16 16" className="w-full h-full" style={{ opacity: 0.5 }}>
              {i === 0 && <><line x1="0" y1="0" x2="8" y2="0" stroke="#A5BC91" strokeWidth="1.5"/><line x1="0" y1="0" x2="0" y2="8" stroke="#A5BC91" strokeWidth="1.5"/></>}
              {i === 1 && <><line x1="16" y1="0" x2="8" y2="0" stroke="#A5BC91" strokeWidth="1.5"/><line x1="16" y1="0" x2="16" y2="8" stroke="#A5BC91" strokeWidth="1.5"/></>}
              {i === 2 && <><line x1="0" y1="16" x2="8" y2="16" stroke="#A5BC91" strokeWidth="1.5"/><line x1="0" y1="16" x2="0" y2="8" stroke="#A5BC91" strokeWidth="1.5"/></>}
              {i === 3 && <><line x1="16" y1="16" x2="8" y2="16" stroke="#A5BC91" strokeWidth="1.5"/><line x1="16" y1="16" x2="16" y2="8" stroke="#A5BC91" strokeWidth="1.5"/></>}
            </svg>
          </div>
        ))}

        {/* Panel body */}
        <div
          className="relative rounded-sm overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(20,18,16,0.92) 0%, rgba(26,22,18,0.88) 100%)',
            border: '1px solid rgba(165,188,145,0.2)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 0 40px rgba(0,0,0,0.8), inset 0 0 30px rgba(0,0,0,0.4), 0 0 0 1px rgba(165,188,145,0.05)',
          }}
        >
          {/* Top ornament strip */}
          <div className="relative px-6 pt-5 pb-1 flex items-center justify-center gap-3">
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(165,188,145,0.3))' }} />
            <svg viewBox="0 0 24 12" className="w-8 h-4" style={{ fill: 'rgba(165,188,145,0.4)' }}>
              <polygon points="12,0 24,12 0,12" />
            </svg>
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(270deg, transparent, rgba(165,188,145,0.3))' }} />
          </div>

          {/* Heading */}
          <div className="px-6 pb-2 text-center">
            <p
              className="font-baroque italic tracking-widest"
              style={{ fontSize: 11, color: 'rgba(165,188,145,0.5)', letterSpacing: '0.3em', fontFamily: 'var(--font-cyber)', textTransform: 'uppercase' }}
            >
              Fontana dei Desideri
            </p>
            <h1
              className="font-baroque mt-1"
              style={{
                fontSize: 22,
                fontWeight: 300,
                color: 'rgba(237,232,224,0.9)',
                letterSpacing: '0.05em',
                textShadow: '0 0 20px rgba(165,188,145,0.2)',
                fontStyle: 'italic',
              }}
            >
              Please make your wish
            </h1>
          </div>

          {/* Divider */}
          <div className="mx-6 mb-4 flex items-center gap-2">
            <div className="flex-1 h-px" style={{ background: 'rgba(165,188,145,0.12)' }} />
            <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(165,188,145,0.3)' }} />
            <div className="flex-1 h-px" style={{ background: 'rgba(165,188,145,0.12)' }} />
          </div>

          {/* Input area */}
          <form onSubmit={handleSubmit} className="px-5 pb-5">
            <div className="relative mb-3">
              <textarea
                ref={inputRef}
                value={wish}
                onChange={handleChange}
                disabled={!isIdle}
                placeholder="Whisper your deepest desire to the fountain..."
                rows={3}
                className="w-full resize-none rounded-sm px-4 py-3 font-baroque"
                style={{
                  background: 'rgba(10,9,8,0.6)',
                  border: `1px solid ${detectedCat ? (CATEGORY_LABELS[detectedCat]?.color + '50') : 'rgba(165,188,145,0.15)'}`,
                  color: 'rgba(237,232,224,0.9)',
                  fontSize: 16,
                  lineHeight: 1.6,
                  fontStyle: 'italic',
                  fontFamily: 'var(--font-baroque)',
                  letterSpacing: '0.02em',
                  outline: 'none',
                  caretColor: '#A5BC91',
                  transition: 'border-color 0.4s ease',
                  boxShadow: detectedCat
                    ? `inset 0 0 15px rgba(0,0,0,0.5), 0 0 10px ${CATEGORY_LABELS[detectedCat]?.glow}`
                    : 'inset 0 0 15px rgba(0,0,0,0.5)',
                }}
              />

              {/* Live category badge */}
              <AnimatePresence>
                {catInfo && (
                  <motion.div
                    className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full font-cyber"
                    style={{
                      background: `${catInfo.color}18`,
                      border: `1px solid ${catInfo.color}40`,
                      color: catInfo.color,
                      fontSize: 9,
                      letterSpacing: '0.15em',
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <span>{catInfo.icon}</span>
                    <span style={{ fontFamily: 'var(--font-cyber)', textTransform: 'uppercase' }}>{catInfo.label}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Submit button */}
            <motion.button
              type="submit"
              disabled={!isIdle || !wish.trim()}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3 rounded-sm relative overflow-hidden"
              style={{
                background: wish.trim() && isIdle
                  ? 'linear-gradient(135deg, rgba(165,188,145,0.15) 0%, rgba(165,188,145,0.08) 100%)'
                  : 'rgba(165,188,145,0.04)',
                border: `1px solid ${wish.trim() && isIdle ? 'rgba(165,188,145,0.4)' : 'rgba(165,188,145,0.1)'}`,
                color: wish.trim() && isIdle ? 'rgba(237,232,224,0.9)' : 'rgba(237,232,224,0.3)',
                transition: 'all 0.4s ease',
                cursor: wish.trim() && isIdle ? 'pointer' : 'not-allowed',
              }}
            >
              {/* Shimmer on hover */}
              {wish.trim() && isIdle && (
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(165,188,145,0.08) 50%, transparent 100%)',
                    backgroundSize: '200% 100%',
                  }}
                  animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                />
              )}
              <span
                className="relative font-baroque italic"
                style={{ fontSize: 16, letterSpacing: '0.12em' }}
              >
                {isIdle ? 'Cast Your Wish' : phase === 'tossing' ? 'Casting...' : phase === 'reacting' ? 'The fountain listens...' : 'Wish Granted'}
              </span>
            </motion.button>
          </form>

          {/* Bottom ornament */}
          <div className="px-6 pb-4 flex items-center justify-center gap-2">
            <div className="flex-1 h-px" style={{ background: 'rgba(165,188,145,0.08)' }} />
            <svg viewBox="0 0 20 8" className="w-6 h-2" style={{ fill: 'rgba(165,188,145,0.25)' }}>
              <ellipse cx="10" cy="4" rx="10" ry="4" />
            </svg>
            <div className="flex-1 h-px" style={{ background: 'rgba(165,188,145,0.08)' }} />
          </div>
        </div>
      </div>

      {/* Bottom hint */}
      <AnimatePresence>
        {isIdle && (
          <motion.p
            className="text-center mt-3 font-cyber"
            style={{ fontSize: 9, letterSpacing: '0.25em', color: 'rgba(165,188,145,0.3)', textTransform: 'uppercase' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            [ Toss a coin · Speak your truth ]
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
