"use client";

import * as React from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Sparkles, Building2, HardHat, Droplets, SprayCan, Briefcase, ChevronRight, ChevronDown, Wind, MapPin, Clock, Phone, MenuIcon, XIcon, Mail, ArrowRight, Stethoscope, GraduationCap, Package } from "lucide-react"
import { cn } from "@/lib/utils"
import { GridCard } from "@/components/ui/grid-card"
import { NavigationMenuLink, NavItemMobile } from "@/components/ui/navigation-menu"
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const FacebookIcon = ({ className = "size-3.5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
)

const InstagramIcon = ({ className = "size-3.5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
)

const LinkedinIcon = ({ className = "size-3.5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z" />
  </svg>
)

const YoutubeIcon = ({ className = "size-3.5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
)

const coreServices = [
  {
    title: "Janitorial Services",
    description: "Recurring cleaning with restroom care built into every route.",
    href: "/janitorial-services",
    icon: Building2,
  },
  {
    title: "Office Cleaning",
    description: "Tailored daytime porters and nightly crews for corporate workplaces.",
    href: "/office-cleaning",
    icon: Briefcase,
  },
  {
    title: "Day Porter Services",
    description: "On-site daytime upkeep for lobbies, restrooms and break rooms.",
    href: "/day-porter-services-worcester-ma",
    icon: Clock,
  },
  {
    title: "Medical Office Cleaning",
    description: "Clinical-grade cleaning and hospital-standard disinfection.",
    href: "/medical-office-cleaning",
    icon: Stethoscope,
  },
  {
    title: "Floor Care Services",
    description: "Specialized care for carpets, hard floors, and more.",
    href: "/floor-care-services-central-ma",
    icon: Sparkles,
  },
  {
    title: "Deep Cleaning",
    description: "Thorough, restorative cleaning to revitalize your facility.",
    href: "/specialty-cleaning-services-central-ma",
    icon: Sparkles,
  },
  {
    title: "Flood Cleanup",
    description: "24/7 response for water, flood, and storm damage.",
    href: "/emergency-restoration-services-central-ma",
    icon: Wind,
  },
  {
    title: "Turnover Cleaning",
    description: "Complete turnover cleaning for properties.",
    href: "/turnover-cleaning-central-ma",
    icon: Droplets,
  },
  {
    title: "Post Construction",
    description: "Detailed cleaning after construction projects.",
    href: "/post-construction-cleaning-massachusetts",
    icon: SprayCan,
  },
]

const industryPages = [
  { title: "Manufacturing & Industrial", href: "/manufacturing-industrial-cleaning-central-ma", icon: HardHat },
  { title: "Medical & Healthcare", href: "/medical-healthcare-cleaning-central-ma", icon: Stethoscope },
  { title: "Offices & Financial", href: "/office-financial-cleaning-central-ma", icon: Briefcase },
  { title: "Educational & Municipal", href: "/school-municipal-cleaning-central-ma", icon: GraduationCap },
  { title: "Property Management", href: "/property-management-cleaning-central-ma", icon: Building2 },
  { title: "Warehouses & Distribution", href: "/warehouse-distribution-cleaning-central-ma", icon: Package },
  { title: "Real Estate", href: "/real-estate-cleaning-central-ma", icon: Building2 },
]

export function Header() {
  const pathname = usePathname()
  const isPostConstruction = pathname?.includes("post-construction")

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex flex-col">
      {/* Top Contact Bar - Brand Navy */}
      <div className="text-white py-2 text-xs font-medium overflow-hidden" style={{ background: "#00B8FF" }}>
        <div className="container mx-auto flex sm:flex-row items-center justify-between px-4">
          {/* Mobile Marquee */}
          <div className="flex sm:hidden w-full whitespace-nowrap overflow-hidden">
            <div className="flex items-center gap-6 animate-marquee">
              <span className="flex items-center gap-1.5 shrink-0"><MapPin className="size-3.5 text-white" />99 Hartwell Street, Suite B, West Boylston, MA 01583</span>
              <Link
                href="/emergency-restoration-services-central-ma"
                className="inline-flex items-center gap-1.5 bg-[#E31837] hover:bg-[#c91530] text-white px-2.5 py-0.5 rounded-full font-bold shadow-sm transition-all hover:scale-105 shrink-0 border border-white/25"
                title="24/7 Emergency Response"
              >
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFE800] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FFE800]" />
                </span>
                <Clock className="size-3 text-white" />
                <span>24/7 Emergency (24 hrs / 7 Days)</span>
              </Link>
              <a href="tel:5088901000" className="flex items-center gap-1.5 font-bold shrink-0 hover:underline"><Phone className="size-3.5 text-[#FFE800]" />Serving New England: 508-890-1000</a>

              <a href="mailto:sales@enterprisecleaningcorp.com" className="flex items-center gap-1.5 shrink-0 hover:underline"><Mail className="size-3.5 text-white" />sales@enterprisecleaningcorp.com</a>
              <span className="flex items-center gap-1.5 shrink-0"><MapPin className="size-3.5 text-white" />99 Hartwell Street, Suite B, West Boylston, MA 01583</span>
              <Link
                href="/emergency-restoration-services-central-ma"
                className="inline-flex items-center gap-1.5 bg-[#E31837] hover:bg-[#c91530] text-white px-2.5 py-0.5 rounded-full font-bold shadow-sm transition-all hover:scale-105 shrink-0 border border-white/25"
                title="24/7 Emergency Response"
              >
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFE800] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FFE800]" />
                </span>
                <Clock className="size-3 text-white" />
                <span>24/7 Emergency (24 hrs / 7 Days)</span>
              </Link>
              <a href="tel:5088901000" className="flex items-center gap-1.5 font-bold shrink-0 hover:underline"><Phone className="size-3.5 text-[#FFE800]" />Serving New England: 508-890-1000</a>

              <a href="mailto:sales@enterprisecleaningcorp.com" className="flex items-center gap-1.5 shrink-0 hover:underline"><Mail className="size-3.5 text-white" />sales@enterprisecleaningcorp.com</a>
            </div>
          </div>
          {/* Desktop Static Bar */}
          <div className="hidden sm:flex items-center w-full justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5"><MapPin className="size-3.5 text-white" />99 Hartwell Street, Suite B, West Boylston, MA 01583</span>
              <span className="text-white/50">|</span>
              <Link
                href="/emergency-restoration-services-central-ma"
                className="inline-flex items-center gap-1.5 bg-[#E31837] hover:bg-[#c91530] text-white px-2.5 py-0.5 rounded-full font-bold shadow-sm hover:shadow-md transition-all hover:scale-105 active:scale-95 group cursor-pointer border border-white/25"
                title="24/7 Emergency Response & Cleaning Services"
              >
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFE800] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FFE800]" />
                </span>
                <Clock className="size-3 text-white" />
                <span>24/7 Emergency (24 hrs / 7 Days)</span>
              </Link>
              <span className="text-white/50">|</span>
              <a href="mailto:sales@enterprisecleaningcorp.com" className="flex items-center gap-1.5 hover:underline"><Mail className="size-3.5 text-white" />sales@enterprisecleaningcorp.com</a>
            </div>
            <div className="flex items-center gap-3">
              <a href="tel:5088901000" className="flex items-center gap-1.5 font-bold hover:underline"><Phone className="size-3.5 text-[#FFE800]" />Serving New England: 508-890-1000</a>
              <span className="text-white/50">|</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.facebook.com/people/Enterprise-Cleaning/61591593631296/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFE800] transition-colors p-0.5"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="size-4" />
                </a>
                <a
                  href="https://www.instagram.com/enterprisecleaningcorporation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFE800] transition-colors p-0.5"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="size-4" />
                </a>
                <a
                  href="https://www.linkedin.com/company/enterprise-cleaning-corporation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFE800] transition-colors p-0.5"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="size-4" />
                </a>
                <a
                  href="https://www.youtube.com/channel/UCWbhRG65QaYXVddmHUU0d3w"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFE800] transition-colors p-0.5"
                  aria-label="YouTube"
                >
                  <YoutubeIcon className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container mx-auto flex h-16 sm:h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/ecc-new-logo.png"
            alt="Enterprise Cleaning Corporation"
            width={220}
            height={64}
            className="h-11 sm:h-14 w-auto object-contain max-h-14"
            priority
          />
        </Link>

        <DesktopMenu />

        <div className="flex items-center gap-2">
          {/* Desktop CTA & Mobile CTA - Hidden on post-construction pages as requested */}
          {!isPostConstruction && (
            <>
              <Button asChild className="hidden md:inline-flex shadow transition-colors text-white font-semibold" style={{ background: "#E31837" }}>
                <Link href="/contact">Get a Free Quote</Link>
              </Button>
              <Link
                href="/contact"
                className="inline-flex md:hidden items-center gap-1.5 px-3 py-2 rounded-lg text-white text-xs font-bold shadow-md active:scale-95 transition-transform"
                style={{ background: "#E31837" }}
              >
                Free Quote
              </Link>
            </>
          )}
          <MobileNav isPostConstruction={isPostConstruction} />
        </div>
      </div>
    </header>
  )
}


const navLinkClass = "inline-flex h-9 items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary focus:bg-primary/10 focus:text-primary focus:outline-none"

function DesktopMenu() {
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null)
  const menuRef = React.useRef<HTMLDivElement>(null)

  // Close on outside click
  React.useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    // Close on Escape
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenDropdown(null)
    }
    document.addEventListener("mousedown", handleClick)
    document.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("mousedown", handleClick)
      document.removeEventListener("keydown", handleKey)
    }
  }, [])


  return (
    <nav className="hidden md:flex items-center gap-1" ref={menuRef}>
      <Link href="/" className={navLinkClass}>Home</Link>

      {/* Services Dropdown */}
      <div className="relative">
        <button
          onClick={() => setOpenDropdown((v) => v === "services" ? null : "services")}
          className={cn(navLinkClass, "gap-1", openDropdown === "services" && "bg-accent text-accent-foreground")}
          aria-expanded={openDropdown === "services"}
        >
          Our Services
          <ChevronDown className={cn("size-3.5 transition-transform duration-200", openDropdown === "services" && "rotate-180")} />
        </button>

        {openDropdown === "services" && (
          <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-50 w-[700px] rounded-2xl border bg-background/95 backdrop-blur-xl shadow-2xl p-6"
            onClick={() => setOpenDropdown(null)}
          >
            <h3 className="text-xs font-black uppercase tracking-widest text-[#00B8FF] mb-4 flex items-center gap-2">
              Our Core Services
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {coreServices.map((link) => (
                <Link key={link.title} href={link.href}>
                  <GridCard className="cursor-pointer hover:border-[#00B8FF]/40 hover:shadow-md transition-all h-full">
                    <link.icon className="text-foreground/80 relative size-5 mb-2 text-[#0090c8]" />
                    <div>
                      <span className="text-foreground/90 text-sm font-bold block">{link.title}</span>
                      <p className="text-muted-foreground mt-1 text-[11px] leading-relaxed">{link.description}</p>
                    </div>
                  </GridCard>
                </Link>
              ))}
              

            </div>
          </div>
        )}
      </div>

      {/* Industries Dropdown */}
      <div className="relative">
        <button
          onClick={() => setOpenDropdown((v) => v === "industries" ? null : "industries")}
          className={cn(navLinkClass, "gap-1", openDropdown === "industries" && "bg-accent text-accent-foreground")}
          aria-expanded={openDropdown === "industries"}
        >
          Industries We Serve
          <ChevronDown className={cn("size-3.5 transition-transform duration-200", openDropdown === "industries" && "rotate-180")} />
        </button>

        {openDropdown === "industries" && (
          <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-50 w-[700px] rounded-2xl border bg-background/95 backdrop-blur-xl shadow-2xl p-6"
            onClick={() => setOpenDropdown(null)}
          >
            <h3 className="text-xs font-black uppercase tracking-widest text-[#E31837] mb-4 flex items-center gap-2">
              Industries We Serve
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {industryPages.map((project) => (
                <Link key={project.title} href={project.href}>
                  <GridCard className="cursor-pointer hover:border-[#E31837]/40 hover:shadow-md transition-all h-full py-4 px-4 flex flex-row items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center shrink-0">
                      <project.icon className="text-[#E31837] relative size-5" />
                    </div>
                    <span className="text-foreground/90 text-sm font-bold leading-tight">{project.title}</span>
                  </GridCard>
                </Link>
              ))}
            </div>
            
            {/* Promo Card at bottom of industries */}
            <div className="mt-6 rounded-xl bg-gradient-to-r from-slate-900 to-[#003057] p-4 text-white flex justify-between items-center shadow-lg">
              <p className="text-sm font-medium text-white/90">Need a tailored cleaning plan for your facility?</p>
              <Link href="/contact" className="text-sm font-bold bg-[#FFE800] text-slate-900 px-5 py-2.5 rounded-lg hover:bg-yellow-400 transition-colors flex items-center gap-2">
                Request Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>

      <Link href="/about" className={navLinkClass}>About Us</Link>
      <Link href="/blog" className={navLinkClass}>Blog</Link>
      <Link href="/contact" className={navLinkClass}>Contact</Link>
    </nav>
  )
}

function MobileNav({ isPostConstruction }: { isPostConstruction?: boolean }) {
  const [open, setOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => { setMounted(true); }, []);

  const close = () => setOpen(false);

  const drawerContent = (
    <>
      {/* Backdrop — fades in/out */}
      <div
        onClick={close}
        className={cn(
          "fixed inset-0 z-[9998] bg-black/50 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      />
      {/* Drawer — slides in from right */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-[9999] w-full sm:max-w-md bg-background flex flex-col shadow-2xl transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Drawer header */}
        <div className="flex h-16 items-center justify-between border-b px-6 shrink-0">
          <span className="font-bold">Enterprise Cleaning</span>
          <button
            type="button"
            onClick={close}
            className="rounded-full p-2 hover:bg-accent transition-colors inline-flex items-center justify-center"
          >
            <XIcon className="size-5" />
            <span className="sr-only">Close</span>
          </button>
        </div>
        {/* Nav links */}
        <div className="overflow-y-auto px-6 pt-5 pb-12 flex-1">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="home" className="border-b-0">
              <Link href="/" onClick={close} className="flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline">
                Home
              </Link>
            </AccordionItem>
            
            <AccordionItem value="services" className="border-b-0">
              <AccordionTrigger className="capitalize hover:no-underline">Our Services</AccordionTrigger>
              <AccordionContent className="space-y-1">
                <ul className="grid gap-1">
                  {coreServices.map((link) => (
                    <li key={link.title} onClick={close}>
                      <NavItemMobile item={link} href={link.href} />
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="industries" className="border-b-0">
              <AccordionTrigger className="capitalize hover:no-underline">Industries We Serve</AccordionTrigger>
              <AccordionContent className="space-y-1">
                <ul className="grid gap-1">
                  {industryPages.map((link) => (
                    <li key={link.title} onClick={close}>
                      <NavItemMobile item={link} href={link.href} />
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="about" className="border-b-0">
              <Link href="/about" onClick={close} className="flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline">
                About Us
              </Link>
            </AccordionItem>
            <AccordionItem value="blog" className="border-b-0">
              <Link href="/blog" onClick={close} className="flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline">
                Blog
              </Link>
            </AccordionItem>
            <AccordionItem value="contact" className="border-b-0">
              <Link href="/contact" onClick={close} className="flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline">
                Contact
              </Link>
            </AccordionItem>
          </Accordion>
          <div className="mt-8 space-y-3">
            {!isPostConstruction && (
              <Button asChild className="w-full text-white font-bold" style={{ background: "#E31837" }} onClick={close}>
                <Link href="/commercial-cleaning-quote">Get a Free Quote</Link>
              </Button>
            )}
            <a
              href="tel:5088901000"
              onClick={close}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border-2 border-[#0090c8] text-[#0090c8] font-bold text-sm bg-sky-50/60 hover:bg-sky-100 transition-colors"
            >
              <Phone className="size-4 text-[#0090c8]" />
              <span>Call (508) 890-1000</span>
            </a>
            <div className="flex items-center justify-center gap-4 pt-2 border-t border-slate-100">
              <a
                href="https://www.facebook.com/people/Enterprise-Cleaning/61591593631296/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-[#0090c8] hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="size-5" />
              </a>
              <a
                href="https://www.instagram.com/enterprisecleaningcorporation"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-[#0090c8] hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="size-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/enterprise-cleaning-corporation/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-[#0090c8] hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="size-5" />
              </a>
              <a
                href="https://www.youtube.com/channel/UCWbhRG65QaYXVddmHUU0d3w"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-[#0090c8] hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <YoutubeIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Hamburger button */}
      <Button size="icon" variant="ghost" className="rounded-md md:hidden" onClick={() => setOpen(true)}>
        <MenuIcon className="size-5" />
      </Button>
      {/* Always mounted in portal — CSS handles show/hide via transition */}
      {mounted && createPortal(drawerContent, document.body)}
    </>
  );
}
