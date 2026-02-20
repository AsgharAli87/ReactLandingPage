import { useEffect, useState } from "react"

export default function RamadanFireworks() {
  const [showBlast, setShowBlast] = useState(true)
  const [showConfetti, setShowConfetti] = useState(true)
  const [showBalloons, setShowBalloons] = useState(true)

  useEffect(() => {
    // Hide blast after animation completes
    const timer = setTimeout(() => {
      setShowBlast(false)
    }, 800)

    // Hide confetti after animation completes
    const timer2 = setTimeout(() => {
      setShowConfetti(false)
    }, 3500)

    return () => {
      clearTimeout(timer)
      clearTimeout(timer2)
    }
  }, [])

  const confettiPieces = Array.from({ length: 40 }, (_, i) => {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffa500', '#D4AF37']
    const color = colors[Math.floor(Math.random() * colors.length)]
    const angle = (Math.random() - 0.5) * 180
    const xDistance = (Math.random() - 0.5) * 500
    const yDistance = 200 + Math.random() * 500
    const rotation = Math.random() * 720 - 360
    const delay = Math.random() * 0.2

    return { id: i, color, angle, xDistance, yDistance, rotation, delay }
  })

  const balloons = Array.from({ length: 8 }, (_, i) => {
    const colors = [
      'linear-gradient(180deg, #ff6b6b 0%, #c92a2a 100%)',
      'linear-gradient(180deg, #4dabf7 0%, #1971c2 100%)',
      'linear-gradient(180deg, #51cf66 0%, #2f9e44 100%)',
      'linear-gradient(180deg, #ffd43b 0%, #fab005 100%)',
      'linear-gradient(180deg, #da77f2 0%, #9c36b5 100%)',
      'linear-gradient(180deg, #ff6b9d 0%, #c2255c 100%)',
      'linear-gradient(180deg, #ffa94d 0%, #e8590c 100%)',
      'linear-gradient(180deg, #22d3ee 0%, #0891b2 100%)',
    ]
    return {
      id: i,
      color: colors[i % colors.length],
      left: 10 + (i * 11),
      delay: i * 0.6,
      duration: 7 + Math.random() * 2
    }
  })

  return (
    <>
      {/* Party Popper Blast - At RAMADAN MUBARAK text */}
      {showBlast && (
        <div 
          className="fixed top-[35%] left-1/2 pointer-events-none z-100"
          style={{
            transform: 'translate(-50%, -50%)',
            animation: 'popperBlast 0.6s ease-out forwards'
          }}
        >
          <div 
            className="rounded-full"
            style={{
              width: '120px',
              height: '120px',
              background: 'radial-gradient(circle, #ffd700, #ffa500)',
              boxShadow: '0 0 60px rgba(212,175,55,0.9)',
            }}
          />
        </div>
      )}

      {/* Confetti */}
      {showConfetti && confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="fixed top-[35%] left-1/2 pointer-events-none z-99"
          style={{
            width: Math.random() > 0.5 ? '8px' : '12px',
            height: Math.random() > 0.5 ? '12px' : '8px',
            backgroundColor: piece.color,
            animation: `confetti 3s ease-out forwards`,
            animationDelay: `${piece.delay}s`,
            transform: 'translate(-50%, -50%)',
            '--fall-x': `${piece.xDistance}px`,
            '--fall-y': `${piece.yDistance}px`,
            '--rotate': `${piece.rotation}deg`,
          }}
        />
      ))}

      {/* Balloons */}
      {showBalloons && balloons.map((balloon) => (
        <div
          key={balloon.id}
          className="fixed bottom-0 pointer-events-none z-98"
          style={{
            left: `${balloon.left}%`,
            animation: `balloonRise ${balloon.duration}s ease-out forwards`,
            animationDelay: `${balloon.delay}s`,
          }}
        >
          <div
            style={{
              animation: 'balloonFloat 3s ease-in-out infinite',
            }}
          >
            {/* Balloon body - Proper oval shape */}
            <div
              className="relative"
              style={{
                width: '65px',
                height: '85px',
                background: balloon.color,
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                boxShadow: '0 5px 20px rgba(0,0,0,0.3)',
                position: 'relative',
              }}
            >
              {/* Shine effect */}
              <div
                className="absolute"
                style={{
                  top: '12px',
                  left: '15px',
                  width: '18px',
                  height: '25px',
                  background: 'rgba(255,255,255,0.6)',
                  borderRadius: '50%',
                  filter: 'blur(2px)',
                }}
              />
              
              {/* Small shine dot */}
              <div
                className="absolute"
                style={{
                  top: '18px',
                  left: '38px',
                  width: '8px',
                  height: '10px',
                  background: 'rgba(255,255,255,0.4)',
                  borderRadius: '50%',
                  filter: 'blur(1px)',
                }}
              />
              
              {/* Balloon knot/tie at bottom */}
              <div
                className="absolute"
                style={{
                  bottom: '-8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '10px',
                  height: '10px',
                  background: balloon.color.replace('180deg', '90deg'),
                  borderRadius: '50% 50% 0 0',
                  filter: 'brightness(0.7)',
                }}
              />
              
              {/* Tie triangle */}
              <div
                className="absolute"
                style={{
                  bottom: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '0',
                  height: '0',
                  borderLeft: '5px solid transparent',
                  borderRight: '5px solid transparent',
                  borderTop: '6px solid rgba(0,0,0,0.4)',
                }}
              />
            </div>
            
            {/* String */}
            <div
              className="absolute"
              style={{
                top: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '1.5px',
                height: '90px',
                background: 'rgba(100,100,100,0.6)',
                boxShadow: '1px 0 2px rgba(0,0,0,0.3)',
              }}
            />
          </div>
        </div>
      ))}
    </>
  )
}