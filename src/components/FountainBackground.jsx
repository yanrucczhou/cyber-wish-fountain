import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

// Draws the grand Trevi-inspired fountain using layered SVG + CSS
export default function FountainBackground({ phase, wishCategory }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 80%, #1a1410 0%, #0D0B0A 60%, #080706 100%)' }}>

      {/* Sky gradient */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, #0D0C15 0%, #111018 20%, #141210 60%, #0D0B0A 100%)'
      }} />

      {/* Distant star field */}
      <StarField />

      {/* Moon / orb */}
      <div className="absolute top-[4%] right-[12%] w-16 h-16 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(206,224,191,0.18) 0%, rgba(165,188,145,0.06) 60%, transparent 100%)',
          boxShadow: '0 0 40px rgba(165,188,145,0.15), 0 0 80px rgba(165,188,145,0.08)',
        }} />

      {/* The Grand Fountain SVG */}
      <FountainSVG phase={phase} wishCategory={wishCategory} />

      {/* Water pool shimmer at bottom */}
      <WaterPool phase={phase} wishCategory={wishCategory} />

      {/* Vignette overlay */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.55) 100%)' }} />

      {/* Scanline holographic effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(165,188,145,0.5) 0px, rgba(165,188,145,0.5) 1px, transparent 1px, transparent 3px)',
        }} />
    </div>
  )
}

function StarField() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 40,
    size: Math.random() * 1.5 + 0.5,
    delay: Math.random() * 4,
    dur: Math.random() * 3 + 2,
  }))
  return (
    <div className="absolute inset-0 pointer-events-none">
      {stars.map(s => (
        <motion.div
          key={s.id}
          className="absolute rounded-full"
          style={{
            left: `${s.x}%`, top: `${s.y}%`,
            width: s.size, height: s.size,
            background: 'rgba(165,188,145,0.7)',
          }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity }}
        />
      ))}
    </div>
  )
}

function FountainSVG({ phase, wishCategory }) {
  // Category-specific water color
  const waterColor = {
    wealth: '#D4AF6A',
    love: '#E8A0B0',
    luck: '#5CDB95',
    default: '#A5BC91',
  }[wishCategory] || '#A5BC91'

  const waterGlow = {
    wealth: 'rgba(212,175,106,0.5)',
    love: 'rgba(232,160,176,0.5)',
    luck: 'rgba(92,219,149,0.5)',
    default: 'rgba(165,188,145,0.5)',
  }[wishCategory] || 'rgba(165,188,145,0.5)'

  return (
    <div className="absolute inset-0 flex items-end justify-center pb-0">
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMax meet"
        className="w-full max-w-3xl"
        style={{ height: '90%' }}
      >
        <defs>
          <linearGradient id="stoneGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3A3530" />
            <stop offset="50%" stopColor="#2A2520" />
            <stop offset="100%" stopColor="#1A1510" />
          </linearGradient>
          <linearGradient id="stoneLight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#252018" />
            <stop offset="40%" stopColor="#4A4540" />
            <stop offset="100%" stopColor="#252018" />
          </linearGradient>
          <linearGradient id="archGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#302C26" />
            <stop offset="100%" stopColor="#1E1B16" />
          </linearGradient>
          <radialGradient id="poolGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={waterColor} stopOpacity="0.25" />
            <stop offset="70%" stopColor={waterColor} stopOpacity="0.12" />
            <stop offset="100%" stopColor={waterColor} stopOpacity="0.04" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="waterGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* === BACK ARCHITECTURE WALL === */}
        {/* Main facade */}
        <rect x="50" y="60" width="700" height="420" fill="url(#archGrad)" rx="2" />
        {/* Facade highlight */}
        <rect x="50" y="60" width="700" height="4" fill="rgba(165,188,145,0.15)" />

        {/* Cornice top molding */}
        <rect x="40" y="55" width="720" height="15" fill="url(#stoneLight)" rx="3" />
        <rect x="30" y="50" width="740" height="10" fill="url(#stoneGrad)" rx="2" />

        {/* Pilasters - left pair */}
        <rect x="80" y="70" width="40" height="380" fill="url(#stoneLight)" />
        <rect x="77" y="70" width="4" height="380" fill="rgba(165,188,145,0.08)" />
        <rect x="160" y="70" width="40" height="380" fill="url(#stoneLight)" />

        {/* Pilasters - right pair */}
        <rect x="600" y="70" width="40" height="380" fill="url(#stoneLight)" />
        <rect x="680" y="70" width="40" height="380" fill="url(#stoneLight)" />
        <rect x="716" y="70" width="4" height="380" fill="rgba(165,188,145,0.08)" />

        {/* Central arch opening */}
        <path d="M 260 440 L 260 180 Q 400 100 540 180 L 540 440 Z" fill="#0D0B0A" opacity="0.7" />
        {/* Arch keystone */}
        <path d="M 380 95 L 400 75 L 420 95 Z" fill="#4A4540" />
        {/* Arch molding */}
        <path d="M 258 180 Q 400 95 542 180" fill="none" stroke="rgba(165,188,145,0.25)" strokeWidth="3" />
        <path d="M 265 185 Q 400 103 535 185" fill="none" stroke="rgba(165,188,145,0.12)" strokeWidth="1.5" />

        {/* Side arch left */}
        <path d="M 100 440 L 100 230 Q 175 195 250 230 L 250 440 Z" fill="#0D0B0A" opacity="0.5" />
        <path d="M 100 230 Q 175 192 250 230" fill="none" stroke="rgba(165,188,145,0.15)" strokeWidth="2" />

        {/* Side arch right */}
        <path d="M 550 440 L 550 230 Q 625 195 700 230 L 700 440 Z" fill="#0D0B0A" opacity="0.5" />
        <path d="M 550 230 Q 625 192 700 230" fill="none" stroke="rgba(165,188,145,0.15)" strokeWidth="2" />

        {/* === SCULPTURES / FIGURES === */}
        {/* Left figure - Neptune-like */}
        <g transform="translate(130, 200)" opacity="0.8">
          <ellipse cx="0" cy="0" rx="18" ry="22" fill="#2A2520" />
          <rect x="-8" y="18" width="16" height="60" fill="#252018" rx="3" />
          <rect x="-15" y="50" width="12" height="45" fill="#1E1B16" rx="2" />
          <rect x="3" y="48" width="12" height="47" fill="#1E1B16" rx="2" />
          <line x1="0" y1="10" x2="30" y2="-10" stroke="#3A3530" strokeWidth="3" />
          <rect x="25" y="-18" width="3" height="30" fill="#4A4540" rx="1" />
        </g>

        {/* Right figure - goddess */}
        <g transform="translate(650, 195)" opacity="0.8">
          <ellipse cx="0" cy="0" rx="16" ry="20" fill="#2A2520" />
          <rect x="-7" y="16" width="14" height="65" fill="#252018" rx="3" />
          <rect x="-14" y="52" width="11" height="43" fill="#1E1B16" rx="2" />
          <rect x="3" y="50" width="11" height="45" fill="#1E1B16" rx="2" />
          <path d="M -10 -5 Q -20 -25 -15 -35" stroke="#3A3530" strokeWidth="2.5" fill="none" />
          <path d="M 10 -5 Q 20 -25 15 -35" stroke="#3A3530" strokeWidth="2.5" fill="none" />
        </g>

        {/* Central statue - Oceanus */}
        <g transform="translate(400, 230)">
          {/* Crown / head */}
          <ellipse cx="0" cy="-30" rx="16" ry="20" fill="#2E2822" />
          <rect x="-6" y="-12" width="12" height="8" fill="#252018" />
          {/* Torso */}
          <path d="M -20 -5 Q 0 5 20 -5 L 22 50 Q 0 60 -22 50 Z" fill="#252018" />
          {/* Left arm raised */}
          <path d="M -20 10 Q -40 -10 -50 -30" stroke="#2E2822" strokeWidth="10" fill="none" strokeLinecap="round" />
          {/* Right arm */}
          <path d="M 20 10 Q 42 0 55 15" stroke="#2E2822" strokeWidth="10" fill="none" strokeLinecap="round" />
          {/* Robe folds */}
          <path d="M -22 50 L -30 120" stroke="#252018" strokeWidth="14" strokeLinecap="round" />
          <path d="M 0 60 L 0 125" stroke="#2A2520" strokeWidth="16" strokeLinecap="round" />
          <path d="M 22 50 L 30 122" stroke="#252018" strokeWidth="14" strokeLinecap="round" />
          {/* Holographic outline highlight */}
          <path d="M -20 -5 Q 0 5 20 -5" stroke="rgba(165,188,145,0.2)" strokeWidth="1" fill="none" />
        </g>

        {/* === FOUNTAIN BASIN TIERS === */}
        {/* Upper small bowl */}
        <ellipse cx="400" cy="340" rx="55" ry="18" fill="url(#stoneGrad)" />
        <ellipse cx="400" cy="336" rx="50" ry="14" fill="#0D0B0A" opacity="0.6" />
        <ellipse cx="400" cy="336" rx="50" ry="14" fill={`url(#poolGrad)`} />
        {/* Upper bowl rim */}
        <path d="M 345 340 Q 400 355 455 340" fill="none" stroke="rgba(165,188,145,0.2)" strokeWidth="2" />

        {/* Pedestal column */}
        <rect x="378" y="355" width="44" height="55" fill="url(#stoneGrad)" rx="2" />
        <rect x="375" y="353" width="50" height="8" fill="url(#stoneLight)" rx="2" />
        <rect x="375" y="405" width="50" height="8" fill="url(#stoneLight)" rx="2" />

        {/* Main upper basin */}
        <ellipse cx="400" cy="415" rx="130" ry="30" fill="url(#stoneGrad)" />
        <ellipse cx="400" cy="410" rx="122" ry="24" fill="#0D0B0A" opacity="0.5" />
        <ellipse cx="400" cy="410" rx="122" ry="24" fill={`url(#poolGrad)`} />

        {/* Main basin rim highlight */}
        <path d="M 278 415 Q 400 432 522 415" fill="none" stroke="rgba(165,188,145,0.18)" strokeWidth="2" />

        {/* Basin wall */}
        <path d="M 278 415 Q 278 445 300 445 L 500 445 Q 522 445 522 415" fill="url(#stoneGrad)" />

        {/* Main pool basin */}
        <ellipse cx="400" cy="460" rx="250" ry="45" fill="url(#stoneGrad)" />
        <ellipse cx="400" cy="452" rx="240" ry="36" fill="url(#poolGrad)" />
        {/* Pool rim highlight */}
        <ellipse cx="400" cy="452" rx="240" ry="36" fill="none" stroke="rgba(165,188,145,0.15)" strokeWidth="1.5" />

        {/* Steps */}
        <ellipse cx="400" cy="505" rx="320" ry="30" fill="#1A1510" />
        <ellipse cx="400" cy="500" rx="318" ry="28" fill="none" stroke="rgba(165,188,145,0.08)" strokeWidth="1" />
        <ellipse cx="400" cy="530" rx="370" ry="28" fill="#141008" />
        <ellipse cx="400" cy="555" rx="400" ry="28" fill="#0D0B0A" />

        {/* === WATER STREAMS === */}
        <WaterStreams waterColor={waterColor} waterGlow={waterGlow} phase={phase} />

        {/* Holographic corner decorations */}
        <g opacity="0.4">
          <line x1="50" y1="60" x2="80" y2="60" stroke="#A5BC91" strokeWidth="1" />
          <line x1="50" y1="60" x2="50" y2="90" stroke="#A5BC91" strokeWidth="1" />
          <line x1="750" y1="60" x2="720" y2="60" stroke="#A5BC91" strokeWidth="1" />
          <line x1="750" y1="60" x2="750" y2="90" stroke="#A5BC91" strokeWidth="1" />
        </g>
      </svg>
    </div>
  )
}

function WaterStreams({ waterColor, waterGlow, phase }) {
  const active = phase === 'reacting' || phase === 'granted'
  return (
    <g>
      {/* Central main jet */}
      <motion.path
        d="M 400 340 Q 395 300 400 260 Q 405 220 400 180"
        fill="none" stroke={waterColor} strokeWidth="3" strokeLinecap="round"
        opacity={active ? 0.9 : 0.5}
        filter="url(#waterGlow)"
      />
      {/* Side jets from upper basin */}
      <path d="M 360 338 Q 330 310 310 330" fill="none" stroke={waterColor} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <path d="M 440 338 Q 470 310 490 330" fill="none" stroke={waterColor} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      {/* Cascading arcs from main basin */}
      {[340, 360, 380, 420, 440, 460].map((x, i) => (
        <path
          key={i}
          d={`M ${x} 415 Q ${x + (i < 3 ? -20 : 20)} 435 ${x + (i < 3 ? -30 : 30)} 455`}
          fill="none" stroke={waterColor} strokeWidth="1.5" strokeLinecap="round"
          opacity={0.25 + (i % 2) * 0.15}
        />
      ))}
      {/* Drips into pool */}
      {[320, 350, 380, 420, 450, 480].map((x, i) => (
        <circle key={i} cx={x} cy="453" r={1 + (i % 2)} fill={waterColor} opacity={0.3} />
      ))}
    </g>
  )
}

function WaterPool({ phase, wishCategory }) {
  const colors = {
    wealth: 'rgba(212,175,106,',
    love: 'rgba(232,160,176,',
    luck: 'rgba(92,219,149,',
    default: 'rgba(165,188,145,',
  }
  const base = colors[wishCategory] || colors.default
  const active = phase === 'reacting' || phase === 'granted'

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[28%] pointer-events-none overflow-hidden">
      {/* Ripple rings */}
      {active && [0, 0.4, 0.8, 1.2].map((delay, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{ borderColor: `${base}0.4)`, width: 40 + i * 20, height: 18 + i * 9 }}
          animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
          transition={{ duration: 2.5, delay, repeat: Infinity }}
        />
      ))}
    </div>
  )
}
