"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import AnimatedLogo from "./animated-logo"
import { usePathname } from "next/navigation"
import TypingText from "./animations/typing-text"

export default function Hero() {
  const [logoDissolved, setLogoDissolved] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  useEffect(() => {
    if (isHomePage) {
      // Dissolve the intro logo after 1.2s. The headline and buttons below
      // are always rendered, so the page is never blank while this runs.
      const logoTimer = setTimeout(() => setLogoDissolved(true), 1200)
      return () => clearTimeout(logoTimer)
    }
    setLogoDissolved(true)
  }, [isHomePage])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const heroHeight = window.innerHeight
      // Complete the transition by 75% of the hero section height
      const progress = Math.min(scrollPosition / (heroHeight * 0.75), 1)
      setScrollProgress(progress)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Calculate background color based on scroll progress
  const backgroundColor = `rgb(${
    229 + (255 - 229) * scrollProgress
  }, ${
    223 + (255 - 223) * scrollProgress
  }, ${
    217 + (255 - 217) * scrollProgress
  })`
  return (
    <section
      className="relative h-screen flex items-center"
      style={{ backgroundColor }}
    >
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/studiophoto1.jpg')",
          filter: "brightness(0.9)"
        }}
      />
      <div
        className="absolute inset-0 z-10"
        style={{
          backgroundColor: `rgba(0, 0, 0, 0.1)`
        }}
      />

      {isHomePage && <AnimatedLogo scrollProgress={scrollProgress} dissolved={logoDissolved} />}

      <div className="container-custom relative z-20 text-white">
        <div className="max-w-2xl mx-auto mt-40" style={{ fontFamily: 'var(--font-montserrat), system-ui, sans-serif' }}>
          <h1 className="text-base md:text-lg mb-8 font-medium max-w-lg overflow-hidden text-center mx-auto">
            <TypingText
              text="Step into Studio Seven. Breathe deeper. Move better. Live well."
              className="whitespace-pre-line"
            />
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 mt-12 justify-center">
            <Button
              size="lg"
              className="bg-white text-charcoal border-2 border-white hover:bg-white/80 rounded-[200px] btn-3d px-12 py-3"
              asChild
            >
              <Link href="/schedule">Book a Class</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent text-white border-2 border-white hover:bg-white hover:text-charcoal rounded-[200px] btn-3d px-12 py-3"
              asChild
            >
              <Link href="/pricing">View Packages</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
