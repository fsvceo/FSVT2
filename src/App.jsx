import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Check, ArrowRight } from 'lucide-react'
import GoldMedallion from './components/GoldMedallion.jsx'

/* ------------------------------------------------------------------ */
/* 6. Typewriter hook                                                  */
/* ------------------------------------------------------------------ */
function useTypewriter(text, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDone(false)

    let index = 0
    let interval

    const start = setTimeout(() => {
      interval = setInterval(() => {
        index += 1
        setDisplayed(text.slice(0, index))
        if (index >= text.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(start)
      clearInterval(interval)
    }
  }, [text, speed, startDelay])

  return { displayed, done }
}

/* ------------------------------------------------------------------ */
/* Brand-adapted nav model                                             */
/* ------------------------------------------------------------------ */
const NAV_LINKS = ['Shop', 'Science', 'Programs', 'Story']
const SERVICE_OPTIONS = ['Organ Support', 'Subscriptions', 'Partnerships', 'Other']

const STATS = [
  { value: '20', label: 'SKUs launched' },
  { value: '3-Herb', label: 'Max per blend' },
  { value: '100%', label: 'Label transparency' },
  { value: '15%', label: 'Subscribe & save' },
]

export default function App() {
  const videoRef = useRef(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [services, setServices] = useState([])

  const { displayed, done } = useTypewriter("we'd love to\nhear from you!")

  /* ---------------------------------------------------------------- */
  /* 3. Desktop mouse-scrubbing of the background video               */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let prevX = null
    let targetTime = 0
    let seeking = false

    const seek = () => {
      if (Math.abs(video.currentTime - targetTime) < 0.001) {
        seeking = false
        return
      }
      seeking = true
      video.currentTime = targetTime
    }

    // Bind a seeked listener so we keep chasing the target frame to frame.
    const onSeeked = () => {
      if (Math.abs(video.currentTime - targetTime) > 0.001) {
        video.currentTime = targetTime
      } else {
        seeking = false
      }
    }

    const handleMouseMove = (event) => {
      if (window.innerWidth < 1024) return // scrubbing disabled on mobile frames
      if (!video.duration) return

      if (prevX === null) {
        prevX = event.clientX
        return
      }

      const delta = event.clientX - prevX
      prevX = event.clientX

      targetTime += (delta / window.innerWidth) * 0.8 * video.duration
      targetTime = Math.max(0, Math.min(video.duration, targetTime)) // clamp

      if (!seeking) seek()
    }

    window.addEventListener('mousemove', handleMouseMove)
    video.addEventListener('seeked', onSeeked)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      video.removeEventListener('seeked', onSeeked)
    }
  }, [])

  /* ---------------------------------------------------------------- */
  /* 3. Mobile autoplay (scrubbing is disabled below 1024px)          */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (window.innerWidth < 1024) {
      video.autoplay = true
      video.loop = true
      const playback = video.play()
      if (playback && typeof playback.catch === 'function') {
        playback.catch(() => {})
      }
    }
  }, [])

  const toggleService = (option) => {
    setServices((current) =>
      current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option],
    )
  }

  return (
    /* 2. General page structure */
    <div className="relative bg-white text-neutral-900 font-sans selection:bg-[#EAECE9] selection:text-[#1C2E1E] antialiased overflow-x-hidden flex flex-col lg:block lg:min-h-screen">
      {/* 3. Background video component (with native scrubbing) */}
      <div className="order-last lg:order-none relative lg:absolute lg:inset-0 lg:z-0 overflow-hidden pointer-events-none w-full aspect-square md:aspect-video lg:aspect-auto lg:h-full bg-neutral-50 lg:bg-transparent">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-right lg:object-right-bottom"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260601_110537_3a579fa0-7bbc-4d94-9d25-0e816c7840f5.mp4"
            type="video/mp4"
          />
        </video>

        {/* Brand scrim: keep the left reading column legible over the molten-gold footage */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/88 to-transparent" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#FAF6EE]/40 to-transparent" />
      </div>

      {/* 5. Content layout container — sits above the video */}
      <div className="relative z-10 flex flex-col lg:min-h-screen">
        <Navbar
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />

        <main className="flex-1 w-full px-6 sm:px-10 lg:px-16 pt-10 pb-16 lg:pt-4 lg:pb-24 flex items-center">
          <div className="grid w-full lg:grid-cols-2 gap-12">
            {/* Left reading column */}
            <div className="max-w-2xl">
              {/* Brand eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 mb-8 rounded-full border border-[#C9942A]/40 bg-[#FDF8EC]/80 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A5E16]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9942A]" />
                Clinically informed · Fully transparent
              </motion.div>

              {/* 6. Headline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="whitespace-pre-line text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02] text-[#1C2E1E] mb-7">
                  {displayed}
                  {!done && (
                    <span className="animate-blink ml-1 inline-block w-[3px] h-[0.9em] -mb-[0.05em] align-baseline bg-[#C9942A]" />
                  )}
                </h1>
              </motion.div>

              {/* 7. Secondary description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <p className="text-lg md:text-xl text-[#5A635A] leading-relaxed font-normal mb-14 max-w-2xl">
                  Whether you have questions, feedback, or want to support your
                  body with pharmaceutical-grade botanicals — drop us a message
                  and we&apos;ll get back to you as soon as possible.
                </p>
              </motion.div>

              {/* 8. Interactive multi-select service pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-2xl font-medium tracking-tight mb-2 text-[#1C2E1E]">
                  What sort of service?
                </h2>
                <p className="opacity-85 text-[#738273] mb-8">Select all that apply</p>

                <div className="flex flex-wrap gap-3">
                  {SERVICE_OPTIONS.map((option) => {
                    const active = services.includes(option)
                    return (
                      <motion.button
                        key={option}
                        type="button"
                        onClick={() => toggleService(option)}
                        whileTap={{ scale: 0.96 }}
                        className={`flex items-center gap-2 rounded-full px-5 py-3 text-base font-medium transition-colors duration-200 ${
                          active
                            ? 'bg-[#1C2E1E] text-white shadow-md shadow-emerald-950/5 transform'
                            : 'bg-white text-[#1C2E1E] border border-[#F1F3F1] hover:bg-[#F1F3F1]/55'
                        }`}
                      >
                        <AnimatePresence initial={false}>
                          {active && (
                            <motion.span
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0, opacity: 0 }}
                              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                              className="flex"
                            >
                              <Check className="h-4 w-4 text-[#C9942A]" strokeWidth={3} />
                            </motion.span>
                          )}
                        </AnimatePresence>
                        {option}
                      </motion.button>
                    )
                  })}
                </div>

                {/* Contingent feedback status banner */}
                <AnimatePresence mode="wait" initial={false}>
                  {services.length === 0 ? (
                    <motion.p
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.5 }}
                      exit={{ opacity: 0 }}
                      className="mt-6 italic text-xs text-[#738273]"
                    >
                      Please click to select services above.
                    </motion.p>
                  ) : (
                    <motion.div
                      key="banner"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#EAECE9] bg-[#FAFBF9] px-6 py-5">
                        <p className="text-sm text-[#1C2E1E]">
                          Ready to inquire about:{' '}
                          <span className="font-semibold">{services.join(', ')}</span>
                        </p>
                        <button
                          type="button"
                          className="group inline-flex items-center gap-2 text-[#4D6D47] uppercase text-xs font-semibold tracking-[0.12em]"
                        >
                          Let&apos;s Go
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Brand trust strip */}
              <motion.dl
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 border-t border-[#EAECE9] pt-8"
              >
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-2xl sm:text-3xl font-semibold text-[#C9942A] tracking-tight">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#738273]">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* Right column reserved for the molten-gold footage (visible on lg) */}
            <div className="hidden lg:block" aria-hidden="true" />
          </div>
        </main>
      </div>

      {/* 4. Full-screen mobile navigation overlay */}
      <div
        className={`fixed inset-0 z-[9] bg-white/95 backdrop-blur-sm transition-opacity duration-300 lg:hidden flex flex-col items-center justify-center gap-8 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <GoldMedallion className="h-16 w-16 mb-2" />
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-3xl text-black font-medium hover:opacity-60 transition-opacity"
          >
            {link}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-2 text-xl text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
        >
          Get in touch
        </a>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 4. Interactive Navbar                                               */
/* ------------------------------------------------------------------ */
function Navbar({ isMobileMenuOpen, setIsMobileMenuOpen }) {
  return (
    <header className="relative z-20 w-full px-6 sm:px-10 lg:px-16 py-6 flex items-center justify-between">
      {/* Logo (left) */}
      <a href="#top" className="flex items-center gap-3">
        <GoldMedallion className="h-10 w-10 sm:h-12 sm:w-12 shrink-0" />
        <span className="text-[21px] sm:text-[26px] tracking-tight text-black font-medium select-none">
          MakeHealthHuman&reg;
        </span>
        <span className="text-[25px] sm:text-[30px] text-[#C9942A] select-none tracking-[-0.02em] font-medium leading-none mb-1">
          &#10033;
        </span>
      </a>

      {/* Desktop nav links (center) */}
      <nav className="hidden md:flex items-center text-[23px] text-black">
        {NAV_LINKS.map((link, index) => (
          <span key={link} className="flex items-center">
            <a
              href={`#${link.toLowerCase()}`}
              className="hover:opacity-60 transition-opacity"
            >
              {link}
            </a>
            {index < NAV_LINKS.length - 1 && (
              <span className="mx-3 text-black/40 select-none">,</span>
            )}
          </span>
        ))}
      </nav>

      {/* Desktop CTA (right) */}
      <a
        href="#contact"
        className="hidden md:inline-block text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
      >
        Get in touch
      </a>

      {/* Mobile hamburger */}
      <button
        type="button"
        aria-label="Toggle menu"
        aria-expanded={isMobileMenuOpen}
        onClick={() => setIsMobileMenuOpen((open) => !open)}
        className="md:hidden relative z-[11] flex h-8 w-8 flex-col items-center justify-center gap-[5px]"
      >
        <span
          className={`w-6 h-[2px] bg-black transition-all duration-300 ${
            isMobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''
          }`}
        />
        <span
          className={`w-6 h-[2px] bg-black transition-all duration-300 ${
            isMobileMenuOpen ? 'opacity-0' : ''
          }`}
        />
        <span
          className={`w-6 h-[2px] bg-black transition-all duration-300 ${
            isMobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''
          }`}
        />
      </button>
    </header>
  )
}
