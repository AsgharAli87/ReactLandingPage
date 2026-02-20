import { useEffect, useRef, useState } from 'react'

export default function QuoteCard({ text, reference, icon }) {
  const ref = useRef()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShow(true),
      { threshold: 0.2 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`relative bg-linear-to-br from-black/60 via-black/40 to-gold/10 border-2 border-gold/40 p-6 sm:p-8 rounded-2xl transition-all duration-700 hover:border-gold/70 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] group overflow-hidden
      ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-16 h-16 opacity-20">
        <svg viewBox="0 0 100 100" className="text-gold">
          <path d="M 0 0 L 100 0 L 100 100 Z" fill="currentColor" opacity="0.3"/>
        </svg>
      </div>
      
      {/* Icon */}
      <div className="text-3xl sm:text-4xl mb-4 opacity-90 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      
      {/* Quote text */}
      <p className="text-gray-100 italic text-sm sm:text-base leading-relaxed mb-4">
        <span className="text-gold text-2xl font-serif mr-1">"</span>
        {text}
        <span className="text-gold text-2xl font-serif ml-1">"</span>
      </p>
      
      {/* Reference with decorative line */}
      <div className="flex items-center gap-3">
        <div className="h-px bg-linear-to-r from-gold/60 to-transparent flex-1"></div>
        <span className="text-gold text-xs sm:text-sm font-medium tracking-wide">— {reference}</span>
        <div className="h-px bg-linear-to-l from-gold/60 to-transparent flex-1"></div>
      </div>
      
      {/* Subtle glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </div>
  )
}
