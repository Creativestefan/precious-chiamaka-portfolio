import { useEffect, useState } from "react"
import {
  animate,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"

import playPolygon from "@/assets/figma/play-polygon.svg"

const HERO_TITLE =
  "Creative Product Designer shaping thoughtful digital products"

function LogoText({ colored = false }: { colored?: boolean }) {
  const baseClass = colored ? "" : "text-white/40"

  return (
    <>
      <span
        className={`${baseClass} transition-colors ${colored ? "text-[#D3CDFD]" : "group-hover:text-[#D3CDFD]"}`}
      >
        Pre
      </span>
      <span
        className={`${baseClass} transition-colors ${colored ? "text-[#CDFDE5]" : "group-hover:text-[#CDFDE5]"}`}
      >
        cio
      </span>
      <span
        className={`${baseClass} transition-colors ${colored ? "text-[#FDDFCD]" : "group-hover:text-[#FDDFCD]"}`}
      >
        us
      </span>
      <span className={`${baseClass} transition-colors`}> </span>
      <span
        className={`${baseClass} transition-colors ${colored ? "text-[#FDCDF2]" : "group-hover:text-[#FDCDF2]"}`}
      >
        CO
      </span>
    </>
  )
}

type LogoMotion = {
  headerOpacity: MotionValue<number>
  headerTransform: MotionValue<string>
  heroOpacity: MotionValue<number>
  heroTransform: MotionValue<string>
}

function useLogoMotion(): LogoMotion {
  const { scrollY } = useScroll()
  const reduceMotion = useReducedMotion()
  const smoothScrollY = useSpring(scrollY, {
    duration: 0.5,
    bounce: 0.2,
  })

  const heroY = useTransform(
    smoothScrollY,
    [0, 88],
    reduceMotion ? [0, 0] : [0, -635]
  )
  const heroScale = useTransform(
    smoothScrollY,
    [0, 88],
    reduceMotion ? [1, 1] : [1, 0.15]
  )
  const heroOpacity = useTransform(smoothScrollY, [0, 44, 72], [1, 0.72, 0])
  const heroTransform = useMotionTemplate`translate(-50%, ${heroY}px) scale(${heroScale})`

  const headerY = useTransform(
    smoothScrollY,
    [26, 88],
    reduceMotion ? [0, 0] : [6, 0]
  )
  const headerScale = useTransform(
    smoothScrollY,
    [26, 88],
    reduceMotion ? [1, 1] : [0.94, 1]
  )
  const headerOpacity = useTransform(smoothScrollY, [26, 58, 88], [0, 0, 1])
  const headerTransform = useMotionTemplate`translate(-50%, -50%) translateY(${headerY}px) scale(${headerScale})`

  return {
    headerOpacity,
    headerTransform,
    heroOpacity,
    heroTransform,
  }
}

function TypingHeadline() {
  const reduceMotion = useReducedMotion()
  const [visibleTitle, setVisibleTitle] = useState("")
  const displayedTitle = reduceMotion ? HERO_TITLE : visibleTitle

  useEffect(() => {
    if (reduceMotion) {
      return
    }

    const controls = animate(0, HERO_TITLE.length, {
      duration: HERO_TITLE.length * 0.04,
      ease: "linear",
      onUpdate: (latest) => {
        setVisibleTitle(HERO_TITLE.slice(0, Math.floor(latest)))
      },
      onComplete: () => setVisibleTitle(HERO_TITLE),
    })

    return () => controls.stop()
  }, [reduceMotion])

  return (
    <h1
      className="relative w-[680px] max-w-[calc(100vw-48px)] text-center text-[40px] leading-[1.1] font-medium tracking-[-0.8px] text-white"
      aria-label={HERO_TITLE}
      data-node-id="10:1798"
    >
      <span className="invisible" aria-hidden="true">
        {HERO_TITLE}
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        {displayedTitle}
      </span>
    </h1>
  )
}

function Hero({ logoMotion }: { logoMotion: LogoMotion }) {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden pt-0 pb-[200px]"
      data-node-id="10:1839"
      data-name="hero"
    >
      <TypingHeadline />

      <div className="flex items-start gap-3" data-node-id="10:1842">
        <a
          className="flex h-12 shrink-0 items-center justify-center rounded-[58px] bg-white px-5 text-center text-[18px] leading-none font-semibold tracking-[-0.54px] text-[#0e0e0e]"
          href="#contact"
          data-node-id="10:1830"
          data-name="button"
        >
          Book a call
        </a>

        <button
          className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-[58px] bg-white/25 px-5 text-center text-[18px] leading-none font-semibold tracking-[-0.54px] text-white"
          type="button"
          data-node-id="10:1849"
          data-name="button"
        >
          <span
            className="flex size-[22px] shrink-0 items-center justify-center"
            aria-hidden="true"
            data-node-id="10:1851"
          >
            <img
              className="block h-5 w-5 rotate-90 object-contain"
              src={playPolygon}
              width={20}
              height={20}
              alt=""
            />
          </span>
          <span className="shrink-0" data-node-id="10:1850">
            Play
          </span>
        </button>
      </div>

      <motion.p
        className="group absolute bottom-10 left-1/2 z-10 text-[254.43px] leading-none font-bold tracking-normal whitespace-nowrap will-change-transform"
        style={{
          fontFamily: '"Redaction 70", serif',
          opacity: logoMotion.heroOpacity,
          transform: logoMotion.heroTransform,
          transformOrigin: "center bottom",
        }}
        aria-label="Precious CO"
      >
        <span className="block">
          <LogoText />
        </span>
      </motion.p>
    </section>
  )
}

export function App() {
  const logoMotion = useLogoMotion()

  return (
    <main className="min-h-svh bg-black">
      <header
        className="sticky top-0 z-30 flex w-full items-center justify-between bg-black px-[44px] py-5 text-white"
        data-node-id="10:2727"
        data-name="header"
      >
        <nav
          className="flex items-center gap-[54px] text-center text-[18px] leading-[1.1] tracking-[-0.4px] whitespace-nowrap"
          aria-label="Primary navigation"
          data-node-id="10:2726"
        >
          <a className="shrink-0" href="#work" data-node-id="10:2720">
            Work
          </a>
          <a className="shrink-0" href="#about" data-node-id="10:2721">
            About
          </a>
          <a className="shrink-0" href="#contact" data-node-id="10:2722">
            Contact
          </a>
        </nav>

        <motion.a
          className="absolute top-1/2 left-1/2 text-[28px] leading-none font-bold tracking-normal whitespace-nowrap will-change-transform"
          style={{
            fontFamily: '"Redaction 70", serif',
            opacity: logoMotion.headerOpacity,
            transform: logoMotion.headerTransform,
          }}
          href="#"
          aria-label="Precious CO"
        >
          <LogoText colored />
        </motion.a>

        <button
          className="flex size-12 shrink-0 flex-col items-center justify-center gap-[5px] rounded-full bg-white/[0.07]"
          type="button"
          aria-label="Open menu"
          data-node-id="10:2725"
        >
          <span
            className="h-0.5 w-5 shrink-0 bg-white"
            data-node-id="10:2723"
          />
          <span
            className="h-0.5 w-5 shrink-0 bg-white"
            data-node-id="10:2724"
          />
        </button>
      </header>

      <Hero logoMotion={logoMotion} />
    </main>
  )
}

export default App
