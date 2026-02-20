import { useEffect, useState } from 'react'
import Moon from './components/Moon'
import Stars from './components/Stars'
import QuoteCard from './components/QuoteCard'
import RamadanFireworks from "./components/RamadanFireworks";

export default function App() {
  const [showText, setShowText] = useState(false)
  const duas = [
  'May Allah fill your heart with peace 🤍',
  'May your Ramadan be full of light 🌙',
  'Allah accepts your prayers 🤲',
  'Mercy, forgiveness & blessings upon you ✨'
]

  useEffect(() => {
    setTimeout(() => setShowText(true), 1500)
  }, [])

  return (
    <div className="relative min-h-screen text-white flex flex-col items-center">
      <Stars />

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center">
        <RamadanFireworks />
        <Moon />

        {showText && (
          <h1 className="mt-8 sm:mt-10 text-3xl sm:text-4xl md:text-6xl font-semibold text-gold tracking-widest">
  {'RAMADAN MUBARAK'.split('').map((char, i) => (
    <span
      key={i}
      className="inline-block opacity-0 animate-fadeIn"
      style={{ animationDelay: `${i * 0.08}s` }}
    >
      {char}
    </span>
  ))}
</h1>
        )}

        <p className="mt-4 text-gray-400 max-w-xl px-6 text-sm sm:text-base">
          May this blessed month bring peace, mercy, and endless blessings to your life.
        </p>
      <button
  onClick={() =>
    alert(duas[Math.floor(Math.random() * duas.length)])
  }
  className="
    mt-6 sm:mt-8
    px-6 sm:px-10
    py-3 sm:py-4
    text-base sm:text-lg
    font-semibold
    text-white
    rounded-full
    bg-linear-to-r from-yellow-400 via-amber-500 to-yellow-600
    shadow-lg shadow-yellow-500/30
    transition-all duration-300 ease-in-out
    hover:scale-110 hover:shadow-yellow-400/50
    active:scale-95
    focus:outline-none focus:ring-4 focus:ring-yellow-300/50
  "
>
  ✨ Tap for a Surprise
</button>
      </section>

      {/* Quotes Section */}
      <section className="w-full max-w-5xl px-4 sm:px-6 md:px-8 pb-20 hover:shadow-glow transition">
        <h2 className="text-3xl text-center text-gold mb-10">Duas & Reflections</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          <QuoteCard
            icon="📖"
            text="O you who believe! Fasting is prescribed for you as it was prescribed for those before you."
            reference="Qur'an 2:183"
          />
          <QuoteCard
            icon="🌙"
            text="When Ramadan begins, the gates of Paradise are opened."
            reference="Hadith"
          />
          <QuoteCard
            icon="🤲"
            text="O Allah, forgive my sins and have mercy on me."
            reference="Dua"
          />
          <QuoteCard
            icon="💝"
            text="The best charity is that given in Ramadan."
            reference="Hadith"
          />
        </div>
      </section>

      {/* Simple Copyright Footer */}
      <footer className="w-full py-6 text-center border-t border-gold/10">
        <div className="max-w-6xl mx-auto px-4 space-y-2">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Reserved by <span className="text-gold font-semibold">Asghar Ali</span>
          </p>
          <p className="text-gold text-xs">
            Ramadan Kareem 2026
          </p>
        </div>
      </footer>
    </div>
  )
}