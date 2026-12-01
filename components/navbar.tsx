"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Close the mobile menu on Escape
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  const onLightBackground = isScrolled || !isHomePage

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-700",
        isScrolled
          ? "bg-white/90 backdrop-blur-sm shadow-sm"
          : isHomePage
            ? "bg-transparent"
            : "bg-white shadow-sm"
      )}
    >
      <div className="container-custom flex items-center justify-between h-10 md:h-20">
        <Link
          href="/"
          aria-label="Studio Seven home"
          className="transform-gpu transition-all duration-700 hover:scale-[1.02] flex items-center"
        >
          <Image
            src="/images/studio-seven-logo.png"
            alt="Studio Seven"
            width={500}
            height={94}
            className={cn(
              "h-6 md:h-10 w-auto transition-all duration-700",
              onLightBackground ? "filter-none" : "brightness-0 invert"
            )}
            style={{
              filter: onLightBackground ? 'none' : 'brightness(0) invert(1)'
            }}
            priority
            quality={100}
          />
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                "text-sm uppercase tracking-wider transform-gpu transition-all duration-700 hover:translate-y-[-2px] flex items-center gap-1 font-['PT_Sans'] relative",
                onLightBackground
                  ? "text-charcoal hover:text-stone"
                  : "text-white hover:text-white/80",
                (pathname === "/about" || pathname === "/matcha-bar") && "after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[1px] after:bg-stone"
              )}
            >
              About <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className={cn(
                onLightBackground
                  ? "bg-white border border-gray-200 shadow-lg"
                  : "bg-transparent backdrop-blur-sm border-none"
              )}
            >
              <DropdownMenuItem className={cn(
                "uppercase text-sm font-['PT_Sans'] transition-colors duration-300",
                onLightBackground
                  ? "text-charcoal hover:text-stone"
                  : "text-white hover:text-white/80"
              )} asChild>
                <Link href="/about">About Us</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className={cn(
                "uppercase text-sm font-['PT_Sans'] transition-colors duration-300",
                onLightBackground
                  ? "text-green-700 hover:text-green-800"
                  : "text-green-300 hover:text-green-200"
              )} asChild>
                <Link href="/matcha-bar">🍵 Matcha Bar</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                "text-sm uppercase tracking-wider transform-gpu transition-all duration-700 hover:translate-y-[-2px] flex items-center gap-1 font-['PT_Sans'] relative",
                onLightBackground
                  ? "text-charcoal hover:text-stone"
                  : "text-white hover:text-white/80",
                (pathname.startsWith("/classes") || pathname === "/privates" || pathname === "/events" || pathname === "/pricing") && "after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[1px] after:bg-stone"
              )}
            >
              Classes <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className={cn(
                onLightBackground
                  ? "bg-white border border-gray-200 shadow-lg"
                  : "bg-transparent backdrop-blur-sm border-none"
              )}
            >
              <DropdownMenuItem className={cn(
                "uppercase text-sm font-['PT_Sans'] transition-colors duration-300",
                onLightBackground
                  ? "text-charcoal hover:text-stone"
                  : "text-white hover:text-white/80"
              )} asChild>
                <Link href="/classes">All Classes</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className={cn(
                "uppercase text-sm font-['PT_Sans'] transition-colors duration-300",
                onLightBackground
                  ? "text-charcoal hover:text-stone"
                  : "text-white hover:text-white/80"
              )} asChild>
                <Link href="/events">Events</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className={cn(
                "uppercase text-sm font-['PT_Sans'] transition-colors duration-300",
                onLightBackground
                  ? "text-charcoal hover:text-stone"
                  : "text-white hover:text-white/80"
              )} asChild>
                <Link href="/privates">Privates</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className={cn(
                "uppercase text-sm font-['PT_Sans'] transition-colors duration-300",
                onLightBackground
                  ? "text-charcoal hover:text-stone"
                  : "text-white hover:text-white/80"
              )} asChild>
                <Link href="/pricing">Pricing</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Link
            href="/schedule"
            className={cn(
              "text-sm uppercase tracking-wider transform-gpu transition-all duration-700 hover:translate-y-[-2px] font-['PT_Sans'] relative",
              onLightBackground
                ? "text-charcoal hover:text-stone"
                : "text-white hover:text-white/80",
              pathname === "/schedule" && "after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[1px] after:bg-stone"
            )}
          >
            Schedule
          </Link>

          <Link
            href="/contact"
            className={cn(
              "text-sm uppercase tracking-wider transform-gpu transition-all duration-700 hover:translate-y-[-2px] font-['PT_Sans'] relative",
              onLightBackground
                ? "text-charcoal hover:text-stone"
                : "text-white hover:text-white/80",
              pathname === "/contact" && "after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[1px] after:bg-stone"
            )}
          >
            Contact
          </Link>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className={cn(
            "md:hidden transition-colors",
            onLightBackground ? "text-charcoal hover:text-stone" : "text-white hover:text-white/80"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden absolute top-10 md:top-20 left-0 right-0 bg-white z-50 shadow-md animate-in fade-in slide-in-from-top duration-300"
        >
          <div className="container-custom py-6 flex flex-col space-y-4">
            <Link
              href="/about"
              className="text-sm uppercase tracking-wider py-2 text-charcoal hover:text-stone transition-colors font-['PT_Sans']"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/matcha-bar"
              className="text-sm uppercase tracking-wider py-2 text-green-700 hover:text-green-800 transition-colors pl-4 font-['PT_Sans']"
              onClick={() => setIsOpen(false)}
            >
              🍵 Matcha Bar
            </Link>
            <Link
              href="/classes"
              className="text-sm uppercase tracking-wider py-2 text-charcoal hover:text-stone transition-colors font-['PT_Sans']"
              onClick={() => setIsOpen(false)}
            >
              Classes
            </Link>
            <Link
              href="/events"
              className="text-sm uppercase tracking-wider py-2 text-charcoal hover:text-stone transition-colors pl-4 font-['PT_Sans']"
              onClick={() => setIsOpen(false)}
            >
              Events
            </Link>
            <Link
              href="/privates"
              className="text-sm uppercase tracking-wider py-2 text-charcoal hover:text-stone transition-colors pl-4 font-['PT_Sans']"
              onClick={() => setIsOpen(false)}
            >
              Privates
            </Link>
            <Link
              href="/pricing"
              className="text-sm uppercase tracking-wider py-2 text-charcoal hover:text-stone transition-colors pl-4 font-['PT_Sans']"
              onClick={() => setIsOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/schedule"
              className="text-sm uppercase tracking-wider py-2 text-charcoal hover:text-stone transition-colors font-['PT_Sans']"
              onClick={() => setIsOpen(false)}
            >
              Schedule
            </Link>
            <Link
              href="/contact"
              className="text-sm uppercase tracking-wider py-2 text-charcoal hover:text-stone transition-colors font-['PT_Sans']"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
