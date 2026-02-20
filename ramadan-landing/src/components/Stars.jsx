export default function Stars() {
  // Generate regular stars (dots)
  const regularStars = [...Array(50)].map((_, i) => ({
    type: 'dot',
    size: Math.random() > 0.7 ? 2 : 1,
    top: Math.random() * 100,
    left: Math.random() * 100,
    animationDelay: Math.random() * 5,
    opacity: 0.3 + Math.random() * 0.6
  }))

  // Generate star shapes (like moon star)
  const shapedStars = [...Array(25)].map((_, i) => ({
    type: 'shape',
    size: 8 + Math.random() * 10,
    top: Math.random() * 100,
    left: Math.random() * 100,
    animationDelay: Math.random() * 5,
    opacity: 0.5 + Math.random() * 0.5,
    rotation: Math.random() * 360
  }))

  // Generate glowing pulse stars
  const glowingStars = [...Array(15)].map((_, i) => ({
    type: 'glow',
    size: 3 + Math.random() * 4,
    top: Math.random() * 100,
    left: Math.random() * 100,
    animationDelay: Math.random() * 5,
    opacity: 0.6 + Math.random() * 0.4
  }))

  // Generate tiny crescent moons
  const crescentStars = [...Array(8)].map((_, i) => ({
    type: 'crescent',
    size: 10 + Math.random() * 6,
    top: Math.random() * 100,
    left: Math.random() * 100,
    animationDelay: Math.random() * 5,
    opacity: 0.4 + Math.random() * 0.4,
    rotation: Math.random() * 360
  }))

  // Generate falling glowing stars
  const fallingStars = [...Array(10)].map((_, i) => ({
    type: 'falling',
    size: 12 + Math.random() * 8,
    left: Math.random() * 100,
    animationDelay: Math.random() * 6,
    duration: 4 + Math.random() * 3,
    rotation: Math.random() * 360
  }))

  const allStars = [...regularStars, ...shapedStars, ...glowingStars, ...crescentStars, ...fallingStars]

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {allStars.map((star, i) => {
        if (star.type === 'dot') {
          return (
            <span
              key={`dot-${i}`}
              className="absolute bg-white rounded-full"
              style={{
                width: `${star.size}px`,
                height: `${star.size}px`,
                top: `${star.top}%`,
                left: `${star.left}%`,
                opacity: star.opacity,
                animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
                animationDelay: `${star.animationDelay}s`,
                boxShadow: '0 0 2px rgba(255, 215, 0, 0.8)'
              }}
            />
          )
        } else if (star.type === 'shape') {
          return (
            <svg
              key={`shape-${i}`}
              width={star.size}
              height={star.size}
              viewBox="0 0 20 20"
              className="absolute"
              style={{
                top: `${star.top}%`,
                left: `${star.left}%`,
                opacity: star.opacity,
                animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
                animationDelay: `${star.animationDelay}s`,
                transform: `rotate(${star.rotation}deg)`,
                filter: 'drop-shadow(0 0 3px rgba(255, 215, 0, 0.8))'
              }}
            >
              <path
                d="M 10 2 L 11.5 8 L 18 9 L 13 13 L 14.5 19 L 10 15 L 5.5 19 L 7 13 L 2 9 L 8.5 8 Z"
                fill="#FFD700"
                opacity="0.9"
              />
            </svg>
          )
        } else if (star.type === 'glow') {
          return (
            <div
              key={`glow-${i}`}
              className="absolute rounded-full"
              style={{
                width: `${star.size}px`,
                height: `${star.size}px`,
                top: `${star.top}%`,
                left: `${star.left}%`,
                opacity: star.opacity,
                background: 'radial-gradient(circle, rgba(255, 215, 0, 1) 0%, rgba(255, 215, 0, 0) 70%)',
                animation: `twinkle ${2 + Math.random() * 2}s ease-in-out infinite`,
                animationDelay: `${star.animationDelay}s`,
                boxShadow: '0 0 8px 2px rgba(255, 215, 0, 0.6)'
              }}
            />
          )
        } else if (star.type === 'crescent') {
          return (
            <svg
              key={`crescent-${i}`}
              width={star.size}
              height={star.size}
              viewBox="0 0 24 24"
              className="absolute"
              style={{
                top: `${star.top}%`,
                left: `${star.left}%`,
                opacity: star.opacity,
                animation: `twinkle ${3 + Math.random() * 3}s ease-in-out infinite`,
                animationDelay: `${star.animationDelay}s`,
                transform: `rotate(${star.rotation}deg)`,
                filter: 'drop-shadow(0 0 2px rgba(255, 215, 0, 0.6))'
              }}
            >
              <path
                d="M 12 2 A 9 9 0 1 0 12 22 A 7 7 0 1 1 12 2 Z"
                fill="none"
                stroke="#FFD700"
                strokeWidth="1.5"
              />
            </svg>
          )
        } else if (star.type === 'falling') {
          return (
            <svg
              key={`falling-${i}`}
              width={star.size}
              height={star.size}
              viewBox="0 0 20 20"
              className="absolute"
              style={{
                left: `${star.left}%`,
                top: '-50px',
                animation: `fallDown ${star.duration}s ease-in ${star.animationDelay}s infinite`,
                transform: `rotate(${star.rotation}deg)`,
                filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 1)) drop-shadow(0 0 12px rgba(255, 215, 0, 0.8))'
              }}
            >
              <path
                d="M 10 2 L 11.5 8 L 18 9 L 13 13 L 14.5 19 L 10 15 L 5.5 19 L 7 13 L 2 9 L 8.5 8 Z"
                fill="#FFD700"
                opacity="0.95"
              />
            </svg>
          )
        }
      })}
    </div>
  )
}