import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FountainBackground from './components/FountainBackground'
import ParticleSystem from './components/ParticleSystem'
import CoinToss from './components/CoinToss'
import WishPanel from './components/WishPanel'
import GrantedScreen from './components/GrantedScreen'
import { detectCategory } from './components/WishPanel'

// Phase flow: idle → tossing → reacting → granted → idle
export default function App() {
  const [phase, setPhase] = useState('idle')
  const [wish, setWish] = useState('')
  const [category, setCategory] = useState('default')
  const [particlesActive, setParticlesActive] = useState(false)

  const handleWish = useCallback((text, cat) => {
    setWish(text)
    setCategory(cat)
    setPhase('tossing')
    setParticlesActive(false)
  }, [])

  const handleCoinLanded = useCallback(() => {
    setPhase('reacting')
    setParticlesActive(true)
    // After reaction, show granted
    setTimeout(() => {
      setPhase('granted')
    }, 3000)
  }, [])

  const handleReset = useCallback(() => {
    setPhase('idle')
    setParticlesActive(false)
    setWish('')
    setCategory('default')
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden min-h-svh" style={{ background: '#0D0B0A' }}>
      {/* Fountain background — reacts to phase + category */}
      <FountainBackground phase={phase} wishCategory={category} />

      {/* Canvas particle system */}
      <ParticleSystem category={category} active={particlesActive} />

      {/* Coin toss animation */}
      <CoinToss
        active={phase === 'tossing'}
        category={category}
        onComplete={handleCoinLanded}
      />

      {/* Main UI layout */}
      <div className="relative z-20 h-svh flex flex-col items-center justify-end pb-10 px-4" style={{ paddingBottom: 'max(40px, env(safe-area-inset-bottom))' }}>

        {/* Title badge at top */}
        <AnimatePresence>
          {phase === 'idle' && (
            <motion.div
              className="absolute top-0 left-0 right-0 flex justify-center pt-safe"
              style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div
                className="flex items-center gap-2 px-4 py-1.5 rounded-full font-cyber"
                style={{
                  background: 'rgba(10,9,8,0.7)',
                  border: '1px solid rgba(165,188,145,0.15)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <motion.div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: '#A5BC91' }}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span style={{ fontSize: 9, letterSpacing: '0.3em', color: 'rgba(165,188,145,0.6)', textTransform: 'uppercase' }}>
                  Wishing Fountain · Roma
                </span>
                <motion.div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: '#A5BC91' }}
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reacting state message */}
        <AnimatePresence>
          {phase === 'reacting' && (
            <motion.div
              className="absolute top-1/4 left-1/2 -translate-x-1/2 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
            >
              <motion.p
                className="font-baroque italic"
                style={{
                  fontSize: 20,
                  color: 'rgba(237,232,224,0.8)',
                  letterSpacing: '0.05em',
                  textShadow: '0 0 20px rgba(165,188,145,0.4)',
                }}
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                The fountain listens...
              </motion.p>
              <motion.div
                className="flex justify-center gap-1 mt-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {[0, 0.15, 0.3].map((delay, i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: '#A5BC91' }}
                    animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.8, delay, repeat: Infinity }}
                  />
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wish input panel — hide when not idle */}
        <AnimatePresence>
          {(phase === 'idle') && (
            <motion.div
              className="w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <WishPanel onWish={handleWish} phase={phase} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Granted overlay */}
      <GrantedScreen
        visible={phase === 'granted'}
        wish={wish}
        category={category}
        onReset={handleReset}
      />

      {/* Holographic scanline overlay — very subtle */}
      <div
        className="absolute inset-0 pointer-events-none z-50"
        style={{
          background: 'repeating-linear-gradient(0deg, rgba(165,188,145,0.015) 0px, rgba(165,188,145,0.015) 1px, transparent 1px, transparent 4px)',
        }}
      />
    </div>
  )
}
