import { useEffect, useState } from 'react'

export default function Moon() {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e) => {
      setPos({
        x: (e.clientX - window.innerWidth / 2) / 50,
        y: (e.clientY - window.innerHeight / 2) / 50,
      })
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  // Crescent moons positions - responsive
  const moons = [
    { left: '8%', mobileLeft: '5%', delay: 0, swingDuration: 3, ribbonLength: 60 },
    { left: '28%', mobileLeft: '25%', delay: 0.5, swingDuration: 3.5, ribbonLength: 80 },
    { left: '50%', mobileLeft: '50%', delay: 1, swingDuration: 2.8, ribbonLength: 70 },
    { left: '72%', mobileLeft: '75%', delay: 0.7, swingDuration: 3.2, ribbonLength: 85 },
    { left: '92%', mobileLeft: '95%', delay: 1.2, swingDuration: 3.6, ribbonLength: 75 },
  ]

  // Lanterns positions - responsive
  const lanterns = [
    { left: '18%', mobileLeft: '15%', delay: 0.3, swingDuration: 4, ribbonLength: 50 },
    { left: '62%', mobileLeft: '62%', delay: 0.8, swingDuration: 3.5, ribbonLength: 55 },
    { left: '82%', mobileLeft: '85%', delay: 0.5, swingDuration: 4.2, ribbonLength: 45 },
  ]

  return (
    <div
      className="fixed top-0 left-0 w-full h-75 pointer-events-none z-40"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
    >
      {/* Hanging Crescent Moons */}
      {moons.map((moon, i) => (
        <div
          key={`moon-${i}`}
          className="absolute hidden sm:block"
          style={{
            left: moon.left,
            top: '10px',
          }}
        >
          {/* Single container for swing animation */}
          <div
            style={{
              transformOrigin: 'top center',
              animation: `swing ${moon.swingDuration}s ease-in-out infinite`,
              animationDelay: `${moon.delay}s`,
            }}
          >
            {/* Ribbon - starts from top */}
            <div
              className="mx-auto"
              style={{
                width: '2px',
                height: `${moon.ribbonLength}px`,
                background: 'linear-gradient(180deg, rgba(212,175,55,0.4), rgba(212,175,55,1))',
              }}
            />
            
            {/* Crescent Moon - directly attached to ribbon */}
            <div className="relative -mt-1">
              <svg width="45" height="45" viewBox="0 0 45 45" className="block mx-auto">
                {/* Glow effect - side specific */}
                <circle cx="22" cy="22" r="20" fill="#FFD700" opacity="0.5" filter="url(#crescentGlow)"/>
                <circle cx="22" cy="22" r="16" fill="#FFF9CC" opacity="0.4" filter="url(#crescentGlow)"/>
                
                {/* Main Crescent */}
                <path
                  d="M 22 4 A 18 18 0 1 0 22 40 A 14 14 0 1 1 22 4"
                  fill="#FFD700"
                  filter="url(#moonHighlight)"
                />
                
                {/* Inner glow on crescent curve */}
                <path
                  d="M 24 8 A 16 16 0 1 0 24 36 A 12 12 0 1 1 24 8"
                  fill="#FFF9E6"
                  opacity="0.5"
                />
                
                {/* Star decoration */}
                <path
                  d="M 13 22 L 15 24 L 18 23 L 16 26 L 17 29 L 13 27 L 9 29 L 10 26 L 8 23 L 11 24 Z"
                  fill="#FFFFFF"
                  opacity="0.9"
                >
                  <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite"/>
                </path>
                
                <defs>
                  <filter id="crescentGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                  
                  <filter id="moonHighlight">
                    <feGaussianBlur stdDeviation="1" result="softGlow"/>
                    <feMerge>
                      <feMergeNode in="softGlow"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      ))}

      {/* Mobile - smaller moons */}
      {moons.slice(1, 4).map((moon, i) => (
        <div
          key={`moon-mobile-${i}`}
          className="absolute block sm:hidden"
          style={{
            left: moon.mobileLeft,
            top: '5px',
          }}
        >
          <div
            style={{
              transformOrigin: 'top center',
              animation: `swing ${moon.swingDuration}s ease-in-out infinite`,
              animationDelay: `${moon.delay}s`,
            }}
          >
            {/* Ribbon */}
            <div
              className="mx-auto"
              style={{
                width: '1.5px',
                height: '40px',
                background: 'linear-gradient(180deg, rgba(212,175,55,0.4), rgba(212,175,55,1))',
              }}
            />
            
            {/* Smaller Moon for mobile */}
            <div className="relative -mt-1">
              <svg width="32" height="32" viewBox="0 0 45 45" className="block mx-auto">
                <circle cx="22" cy="22" r="18" fill="#FFD700" opacity="0.5" filter="url(#crescentGlowMobile)"/>
                <path
                  d="M 22 4 A 18 18 0 1 0 22 40 A 14 14 0 1 1 22 4"
                  fill="#FFD700"
                />
                <path
                  d="M 24 8 A 16 16 0 1 0 24 36 A 12 12 0 1 1 24 8"
                  fill="#FFF9E6"
                  opacity="0.5"
                />
                <path
                  d="M 13 22 L 15 24 L 17 23 L 15.5 25.5 L 16 28 L 13 26.5 L 10 28 L 10.5 25.5 L 9 23 L 11 24 Z"
                  fill="#FFFFFF"
                  opacity="0.9"
                >
                  <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite"/>
                </path>
                
                <defs>
                  <filter id="crescentGlowMobile" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      ))}

      {/* Hanging Lanterns */}
      {lanterns.map((lantern, i) => (
        <div
          key={`lantern-${i}`}
          className="absolute hidden sm:block"
          style={{
            left: lantern.left,
            top: '8px',
          }}
        >
          <div
            style={{
              transformOrigin: 'top center',
              animation: `swing ${lantern.swingDuration}s ease-in-out infinite`,
              animationDelay: `${lantern.delay}s`,
            }}
          >
            {/* Ribbon */}
            <div
              className="mx-auto"
              style={{
                width: '2px',
                height: `${lantern.ribbonLength}px`,
                background: 'linear-gradient(180deg, rgba(212,175,55,0.3), rgba(212,175,55,0.9))',
              }}
            />
            
            {/* Lantern - directly attached */}
            <div className="relative -mt-0.5">
              <svg width="38" height="56" viewBox="0 0 38 56" className="block mx-auto">
                {/* Top hook - connected to ribbon */}
                <ellipse cx="19" cy="2" rx="3" ry="2" fill="#D4AF37"/>
                
                {/* Top cap */}
                <ellipse cx="19" cy="5" rx="11" ry="3.5" fill="#D4AF37" opacity="0.95"/>
                
                {/* Lantern body glow */}
                <rect x="7" y="7" width="24" height="34" rx="3" fill="#FFD700" opacity="0.5" filter="url(#lanternGlow)"/>
                
                {/* Lantern body */}
                <rect x="9" y="7" width="20" height="34" rx="2" fill="url(#lanternGrad)" stroke="#D4AF37" strokeWidth="1.2"/>
                
                {/* Decorative lines */}
                <line x1="9" y1="13" x2="29" y2="13" stroke="#FFE680" strokeWidth="0.8" opacity="0.7"/>
                <line x1="9" y1="20" x2="29" y2="20" stroke="#FFE680" strokeWidth="0.8" opacity="0.7"/>
                <line x1="9" y1="27" x2="29" y2="27" stroke="#FFE680" strokeWidth="0.8" opacity="0.7"/>
                <line x1="9" y1="34" x2="29" y2="34" stroke="#FFE680" strokeWidth="0.8" opacity="0.7"/>
                
                {/* Windows */}
                <ellipse cx="14" cy="18" rx="2.5" ry="4" fill="#FFF9E6" opacity="0.8"/>
                <ellipse cx="24" cy="18" rx="2.5" ry="4" fill="#FFF9E6" opacity="0.8"/>
                <ellipse cx="19" cy="30" rx="3" ry="5" fill="#FFF9E6" opacity="0.7"/>
                
                {/* Inner light */}
                <ellipse cx="19" cy="24" rx="6" ry="11" fill="#FFFACD" opacity="0.6"/>
                
                {/* Bottom cap */}
                <ellipse cx="19" cy="41" rx="10" ry="3" fill="#B8941F" opacity="0.9"/>
                
                {/* Bottom decoration */}
                <circle cx="19" cy="47" r="2.5" fill="#D4AF37">
                  <animate attributeName="opacity" values="0.7;1;0.7" dur="1.6s" repeatCount="indefinite"/>
                </circle>
                
                <defs>
                  <linearGradient id="lanternGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.9"/>
                    <stop offset="50%" stopColor="#FFD700" stopOpacity="0.65"/>
                    <stop offset="100%" stopColor="#B8941F" stopOpacity="0.9"/>
                  </linearGradient>
                  
                  <filter id="lanternGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      ))}

      {/* Mobile - single lantern */}
      <div
        className="absolute block sm:hidden"
        style={{
          left: '50%',
          top: '5px',
          transform: 'translateX(-50%)',
        }}
      >
        <div
          style={{
            transformOrigin: 'top center',
            animation: 'swing 3.5s ease-in-out infinite',
          }}
        >
          {/* Ribbon */}
          <div
            className="mx-auto"
            style={{
              width: '1.5px',
              height: '35px',
              background: 'linear-gradient(180deg, rgba(212,175,55,0.3), rgba(212,175,55,0.9))',
            }}
          />
          
          {/* Smaller Lantern for mobile */}
          <div className="relative -mt-0.5">
            <svg width="28" height="42" viewBox="0 0 38 56" className="block mx-auto">
              <ellipse cx="19" cy="2" rx="2.5" ry="1.5" fill="#D4AF37"/>
              <ellipse cx="19" cy="5" rx="9" ry="3" fill="#D4AF37" opacity="0.95"/>
              <rect x="9" y="7" width="20" height="34" rx="2" fill="url(#lanternGradMobile)" stroke="#D4AF37" strokeWidth="1"/>
              <line x1="9" y1="13" x2="29" y2="13" stroke="#FFE680" strokeWidth="0.6" opacity="0.7"/>
              <line x1="9" y1="20" x2="29" y2="20" stroke="#FFE680" strokeWidth="0.6" opacity="0.7"/>
              <line x1="9" y1="27" x2="29" y2="27" stroke="#FFE680" strokeWidth="0.6" opacity="0.7"/>
              <ellipse cx="14" cy="18" rx="2" ry="3.5" fill="#FFF9E6" opacity="0.8"/>
              <ellipse cx="24" cy="18" rx="2" ry="3.5" fill="#FFF9E6" opacity="0.8"/>
              <ellipse cx="19" cy="30" rx="2.5" ry="4" fill="#FFF9E6" opacity="0.7"/>
              <ellipse cx="19" cy="24" rx="5" ry="9" fill="#FFFACD" opacity="0.6"/>
              <ellipse cx="19" cy="41" rx="9" ry="2.5" fill="#B8941F" opacity="0.9"/>
              <circle cx="19" cy="46" r="2" fill="#D4AF37">
                <animate attributeName="opacity" values="0.7;1;0.7" dur="1.6s" repeatCount="indefinite"/>
              </circle>
              
              <defs>
                <linearGradient id="lanternGradMobile" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.9"/>
                  <stop offset="50%" stopColor="#FFD700" stopOpacity="0.65"/>
                  <stop offset="100%" stopColor="#B8941F" stopOpacity="0.9"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}