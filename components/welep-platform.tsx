"use client"

import { useState, useEffect } from "react"
import {
  Users,
  Phone,
  ArrowUpRight,
  ChevronRight,
  MapPin,
  Calendar,
  Filter,
  X,
  CheckCircle2,
  Star,
  ChevronDown,
  ArrowRight,
  Mail,
  Send,
  Shield,
  HardHat,
  Sparkles,
  Clock,
  Volume2,
  VolumeX,
  Music,
  ChefHat,
  Coffee,
  ShieldCheck,
  Factory,
} from "lucide-react"
import { WelepLogoSVG } from "@/components/welep-logo"
import { GlobalEarthScene } from "@/components/global-earth-scene"

type Deal = {
  id: number
  title: string
  category: string
  company: string
  budget: string
  location: string
  visa: string
  country: string
  flag: string
  benefits: string[]
  description: string
}

const mockDeals: Deal[] = [
  {
    id: 1,
    title: "Fintech Advisory & Venture Structuring",
    category: "IT & Finance",
    company: "Welep Global Malta",
    budget: "€120,000 - €180,000 / Year",
    location: "Sliema, Malta",
    visa: "Golden Visa / Single Permit Fast-Track",
    country: "Malta",
    flag: "🇲🇹",
    benefits: [
      "Full Corporate Relocation",
      "Tax Structuring Protection",
      "Hybrid Executive Workspace",
      "Direct Schengen Access",
    ],
    description:
      "Structure direct international operations in Malta. This package includes localized legal setup, dual-tax advisory services, and placement structures for top-tier fintech specialists.",
  },
  {
    id: 3,
    title: "Digital Tech Nomad & Enterprise Licensing",
    category: "Tech & Engineering",
    company: "Iberian Advisory Labs",
    budget: "€95,000 - €150,000 / Year",
    location: "Madrid, Spain",
    visa: "Golden Visa Pathway",
    country: "Spain",
    flag: "🇪🇸",
    benefits: [
      "Full Family Relocation Clearance",
      "Corporate Venture Fund Setup",
      "Bilingual Legal Advisors",
      "Fast-Track Investment Validation",
    ],
    description:
      "Premium tech hub incorporation with dedicated local employment solutions. Benefit from modern Spanish entrepreneurial taxation codes and accelerated Golden Visa approvals.",
  },
  {
    id: 4,
    title: "Advanced Industrial Manufacturing Relocation",
    category: "Engineering & Construction",
    company: "Central European Heavy Industry Group",
    budget: "€110,000 - €165,000 / Year",
    location: "Bratislava, Slovakia",
    visa: "Slovak National Visa Program",
    country: "Slovakia",
    flag: "🇸🇰",
    benefits: [
      "Subsidized Industrial Zones",
      "Direct European Transport Corridors",
      "Dedicated Legal Counsel",
      "Corporate Visa Sponsoring",
    ],
    description:
      "Establish supply chain dominance in the heart of Europe. We coordinate complete technical setup, manufacturing licenses, and accelerated work visas for heavy engineers.",
  },
]

type CountryInsight = {
  flag: string
  title: string
  description: string
  dealHighlight: string
}

const countryInsights: Record<string, CountryInsight> = {
  Malta: {
    flag: "🇲🇹",
    title: "Malta Global Hub",
    description:
      "The epicenter of our Mediterranean operations. Perfect flat tax frameworks (15% for highly qualified assets), premium iGaming/Fintech licenses, and Schengen Single Work Permit clearance structures.",
    dealHighlight: "Fintech Setup & Premium Sponsoring Package",
  },
  Spain: {
    flag: "🇪🇸",
    title: "Spain Digital Frontier",
    description:
      "Advanced technological licensing and fast-track Golden Visa advisory. Scale engineering or decentralized business networks out of Barcelona, Madrid, and Malaga.",
    dealHighlight: "Digital Corporate Headquarters setup program",
  },
  Slovakia: {
    flag: "🇸🇰",
    title: "Slovakia Heavy Corridor",
    description:
      "Strategic central European manufacturing node. Direct industrial visa integration, highly accessible logistics corridors, and sovereign infrastructure setups.",
    dealHighlight: "Advanced Technical Relocation & factory scale",
  },
}

export default function WelepPlatform() {
  const [introActive, setIntroActive] = useState(true)
  const [activePage, setActivePage] = useState("home")
  const [transitioning, setTransitioning] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 })
  const [cursorRingPos, setCursorRingPos] = useState({ x: -100, y: -100 })

  const [audioEnabled, setAudioEnabled] = useState(false)
  const [planeSoundEnabled, setPlaneSoundEnabled] = useState(false)

  const [isHovered, setIsHovered] = useState(false)

  const [selectedCountry, setSelectedCountry] = useState("Malta")
  const [searchQuery, setSearchQuery] = useState("")
  const [dealCategory, setDealCategory] = useState("All")
  const [activeDealDetail, setActiveDealDetail] = useState<Deal | null>(null)
  const [applyModalOpen, setApplyModalOpen] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)

  const [applicantName, setApplicantName] = useState("")
  const [applicantEmail, setApplicantEmail] = useState("")

  const [scrolled, setScrolled] = useState(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(0)

  const [liveOpenStatus, setLiveOpenStatus] = useState({ open: true, text: "Open Now" })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const updateTimeStatus = () => {
      const now = new Date()
      const day = now.getDay()
      const hour = now.getHours()

      if (day >= 1 && day <= 5) {
        if (hour >= 8 && hour < 15) {
          setLiveOpenStatus({ open: true, text: "Open Now" })
        } else {
          setLiveOpenStatus({ open: false, text: "Closed Now" })
        }
      } else {
        setLiveOpenStatus({ open: false, text: "Closed for the Weekend" })
      }
    }
    updateTimeStatus()
    const interval = setInterval(updateTimeStatus, 30000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY })
    const moveRing = (e: MouseEvent) => {
      setTimeout(() => setCursorRingPos({ x: e.clientX, y: e.clientY }), 50)
    }
    window.addEventListener("mousemove", moveCursor)
    window.addEventListener("mousemove", moveRing)
    return () => {
      window.removeEventListener("mousemove", moveCursor)
      window.removeEventListener("mousemove", moveRing)
    }
  }, [])

  const triggerHoverOn = () => setIsHovered(true)
  const triggerHoverOff = () => setIsHovered(false)

  const navigateToPage = (pageName: string) => {
    if (pageName === activePage) return
    setTransitioning(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
    setTimeout(() => {
      setActivePage(pageName)
      setActiveDealDetail(null)
    }, 700)
    setTimeout(() => setTransitioning(false), 1400)
  }

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setApplyModalOpen(false)
    }, 2500)
  }

  const SoundscapeController = () => (
    <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 ml-4">
      <button
        onClick={() => setAudioEnabled(!audioEnabled)}
        className="text-gray-400 hover:text-cyan-400 transition-colors"
        title="Ambient Music"
        aria-label="Toggle ambient music"
      >
        {audioEnabled ? <Music className="w-4 h-4 text-cyan-400" /> : <Music className="w-4 h-4" />}
      </button>
      <button
        onClick={() => setPlaneSoundEnabled(!planeSoundEnabled)}
        className="text-gray-400 hover:text-cyan-400 transition-colors"
        title="Plane Sound Effects"
        aria-label="Toggle plane sound effects"
      >
        {planeSoundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
      </button>

      {audioEnabled && (
        <iframe
          src="https://www.youtube.com/embed/AgQWrB5b0ME?autoplay=1&loop=1&playlist=AgQWrB5b0ME"
          className="hidden"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          title="Ambient Music"
        />
      )}
      {planeSoundEnabled && (
        <iframe
          src="https://www.youtube.com/embed/sXANrP1738A?autoplay=1"
          className="hidden"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          title="Plane Sound"
        />
      )}
    </div>
  )

  return (
    <div
      className={`min-h-screen bg-[#02040A] text-white select-none selection:bg-cyan-500 selection:text-black overflow-hidden relative ${
        isHovered ? "hovered-interactive" : ""
      }`}
    >
      {/* Background Interactive Radial Flares */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.06),transparent_45%)]" />
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,212,255,0.05),transparent_40%)]" />

      {/* Luxury Custom Interactive Cursors */}
      <div className="custom-cursor hidden lg:block" style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }} />
      <div
        className="custom-cursor-ring hidden lg:block"
        style={{ left: `${cursorRingPos.x}px`, top: `${cursorRingPos.y}px` }}
      />

      {/* Page Transitions Overlay */}
      <div className={`shutter-overlay ${transitioning ? "shutter-animate" : ""}`} />

      {/* INTRO MODULE */}
      {introActive && (
        <div className="fixed inset-0 bg-[#02040A] z-[99999] flex flex-col items-center justify-center p-6 text-center">
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <GlobalEarthScene highlightedCountry={selectedCountry} />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <div className="flex flex-col items-center gap-4 mb-8">
              <WelepLogoSVG className="w-24 h-24 drop-shadow-[0_0_20px_rgba(0,212,255,0.4)] animate-pulse" />
              <div className="text-center mt-2">
                <span className="font-space font-extrabold text-3xl tracking-widest uppercase text-white block">WELEP</span>
                <span className="text-xs text-gray-400 tracking-[0.4em] uppercase font-space block mt-1">
                  — CONSULTING —
                </span>
              </div>
            </div>

            <h1 className="text-4xl md:text-7xl font-space font-extrabold tracking-tight text-white mb-6 leading-none max-w-3xl uppercase text-cinematic text-balance">
              The Future of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500">
                Strategic Consulting
              </span>
            </h1>

            <p
              className="text-gray-400 text-lg md:text-xl font-light mb-12 max-w-2xl text-cinematic text-pretty"
              style={{ animationDelay: "0.3s" }}
            >
              Where premium legal structures meet borderless mobility. Scale corporate networks across Europe&apos;s most
              profitable jurisdictions.
            </p>

            <button
              onMouseEnter={triggerHoverOn}
              onMouseLeave={triggerHoverOff}
              onClick={() => setIntroActive(false)}
              className="group relative px-8 py-4 bg-transparent text-white font-space font-semibold text-lg tracking-wider rounded-full overflow-hidden transition-all duration-300 border border-cyan-400/30 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(0,212,255,0.4)]"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              <span className="relative z-10 flex items-center gap-3">
                ENTER PLATFORM <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          <div className="absolute bottom-8 text-xs tracking-widest text-gray-500 font-space uppercase">
            © 2026 Welep Consulting • Premium Sovereign Solutions
          </div>
        </div>
      )}

      {/* NAVIGATION BAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "glass-nav py-4 shadow-lg" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <div
            onClick={() => navigateToPage("home")}
            onMouseEnter={triggerHoverOn}
            onMouseLeave={triggerHoverOff}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <WelepLogoSVG className="w-10 h-10 transition-transform duration-300 group-hover:rotate-[5deg]" />
            <div className="flex flex-col">
              <span className="font-space font-extrabold tracking-widest text-sm uppercase text-white leading-none">
                WELEP
              </span>
              <span className="text-[8px] text-gray-400 tracking-widest uppercase font-space leading-none mt-1">
                CONSULTING
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 font-space text-sm font-medium tracking-wide">
            {["home", "jobs", "about", "contact"].map((page) => (
              <span
                key={page}
                onClick={() => navigateToPage(page)}
                onMouseEnter={triggerHoverOn}
                onMouseLeave={triggerHoverOff}
                className={`cursor-pointer uppercase transition-all duration-200 hover:text-cyan-400 relative py-1 ${
                  activePage === page ? "text-cyan-400 font-semibold" : "text-gray-400"
                }`}
              >
                {page === "jobs" ? "Deals Portfolio" : page}
                {activePage === page && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />
                )}
              </span>
            ))}
          </div>

          <div className="flex items-center">
            <SoundscapeController />
            <button
              onClick={() => navigateToPage("jobs")}
              onMouseEnter={triggerHoverOn}
              onMouseLeave={triggerHoverOff}
              className="ml-4 px-6 py-2.5 rounded-full bg-white text-black font-space text-sm font-semibold tracking-wide hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all duration-300"
            >
              Consult Deals
            </button>
          </div>
        </div>
      </nav>

      {/* HOME PAGE */}
      {activePage === "home" && (
        <div className="pt-24 min-h-screen">
          {/* Hero */}
          <section className="relative min-h-[90vh] flex items-center px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 md:pt-0">
            <div className="absolute inset-0 w-full h-full -z-10 opacity-30">
              <GlobalEarthScene highlightedCountry={selectedCountry} />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-space font-semibold tracking-wider uppercase mb-6 w-fit">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                BORDERLESS ENTERPRISE MOBILITY
              </div>

              <h1 className="text-4xl md:text-7xl font-space font-extrabold tracking-tight text-white mb-6 uppercase leading-none text-balance">
                Expand In Europe <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-500">
                  Without Limits.
                </span>
              </h1>

              <p className="text-gray-300 text-lg md:text-xl font-light mb-10 max-w-xl leading-relaxed text-pretty">
                Connect your business or talent with Europe&apos;s premium technological, logistics, and legal
                jurisdictions. We organize high-level corporate transfers, sovereign tax restructuring, and long-term
                residency.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigateToPage("jobs")}
                  onMouseEnter={triggerHoverOn}
                  onMouseLeave={triggerHoverOff}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-space font-semibold text-sm tracking-wide hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transform hover:-translate-y-0.5 transition-all duration-300"
                >
                  Explore Deals Matrix
                </button>
                <button
                  onClick={() => navigateToPage("about")}
                  onMouseEnter={triggerHoverOn}
                  onMouseLeave={triggerHoverOff}
                  className="px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-white/20 text-white font-space font-semibold text-sm tracking-wide hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
                >
                  Our Philosophy <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-center justify-center relative min-h-[450px] z-10">
              <div className="w-full h-full relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 to-purple-500/5 rounded-full blur-3xl" />
                <GlobalEarthScene highlightedCountry={selectedCountry} />
              </div>
            </div>
          </section>

          {/* We offer you deals */}
          <section className="py-24 px-6 md:px-12 bg-gradient-to-b from-[#040914] via-transparent to-[#040914]">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-xs font-space tracking-widest text-cyan-400 uppercase font-semibold">
                  EXCLUSIVE EUROPEAN PORTFOLIOS
                </span>
                <h2 className="text-3xl md:text-5xl font-space font-extrabold text-white mt-3 uppercase">
                  We Offer You Deals
                </h2>
                <p className="text-gray-400 mt-4 text-base text-pretty">
                  Choose a premium European jurisdiction to instantly customize your Welep Consulting service,
                  investment models, and structural pathways.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-6 mb-12 max-w-6xl mx-auto">
                {Object.keys(countryInsights).map((key) => {
                  const item = countryInsights[key]
                  const isSelected = selectedCountry === key
                  return (
                    <div
                      key={key}
                      onClick={() => setSelectedCountry(key)}
                      onMouseEnter={triggerHoverOn}
                      onMouseLeave={triggerHoverOff}
                      className={`glass-card p-8 rounded-2xl cursor-pointer relative overflow-hidden group transition-all duration-500 border w-full sm:w-[260px] flex-shrink-0 ${
                        isSelected
                          ? "border-cyan-400/50 bg-cyan-500/10 shadow-[0_0_35px_rgba(0,212,255,0.15)]"
                          : "border-white/5 bg-white/[0.01]"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="text-5xl drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">{item.flag}</div>
                        <div
                          className={`px-2 py-1 rounded text-[9px] font-mono tracking-widest uppercase ${
                            isSelected ? "bg-cyan-400 text-black font-bold" : "bg-white/5 text-gray-400"
                          }`}
                        >
                          {key} Hub
                        </div>
                      </div>

                      <h3 className="font-space font-extrabold text-xl text-white mb-2 tracking-wide uppercase">
                        {key}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed mb-6 h-20">{item.description}</p>

                      <div className="pt-4 border-t border-white/5">
                        <span className="text-[10px] text-gray-500 font-space block uppercase tracking-wider">
                          Premium Package Deals
                        </span>
                        <span className="text-xs text-cyan-400 font-semibold block mt-1">{item.dealHighlight}</span>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="glass-card p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden flex flex-col lg:flex-row justify-between items-center gap-8 bg-gradient-to-r from-[#081321] via-[#02040a] to-[#0d1c31]">
                <div className="max-w-2xl">
                  <span className="text-xs font-mono text-purple-400 tracking-wider uppercase">
                    Active Legal Corridor
                  </span>
                  <h3 className="text-2xl md:text-4xl font-space font-extrabold text-white mt-2">
                    WELEP {selectedCountry.toUpperCase()} INVESTMENT PORTFOLIO
                  </h3>
                  <p className="text-gray-300 text-sm mt-3 leading-relaxed text-pretty">
                    We manage the entire infrastructure—including corporate incorporation, high-level licensing,
                    Schengen Visa processing, local real estate scouting, and sovereign double-tax optimization.
                  </p>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setDealCategory(selectedCountry)
                      navigateToPage("jobs")
                    }}
                    onMouseEnter={triggerHoverOn}
                    onMouseLeave={triggerHoverOff}
                    className="px-8 py-4 rounded-full bg-cyan-400 text-black font-space font-bold text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(0,212,255,0.4)] hover:bg-cyan-300 transition-all duration-300 whitespace-nowrap"
                  >
                    View Deals for {selectedCountry}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Industries Cubes */}
          <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-xs font-space tracking-widest text-purple-400 uppercase font-semibold">
                PREMIUM ADVISORY SECTORS
              </span>
              <h2 className="text-3xl md:text-5xl font-space font-extrabold text-white mt-3 uppercase">
                SECTOR SPECIALIZATION
              </h2>
              <p className="text-gray-400 mt-4 text-pretty">
                Hover over our holographic 3D Industry cubes to unlock sector-specific compensation, visa paths, and
                corporate setups.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 justify-items-center">
              {[
                {
                  name: "Cuisinier",
                  icon: <ChefHat className="w-8 h-8 text-cyan-400" />,
                  desc: "Chef roles in premium Mediterranean establishments.",
                  avgSalary: "€22K - €32K",
                },
                {
                  name: "Serveur",
                  icon: <Coffee className="w-8 h-8 text-purple-400" />,
                  desc: "Service roles in luxury resorts & restaurants.",
                  avgSalary: "€18K - €26K",
                },
                {
                  name: "Construction",
                  icon: <HardHat className="w-8 h-8 text-cyan-400" />,
                  desc: "Bâtiment, électricité, plomberie, placoplatre...",
                  avgSalary: "€25K - €40K",
                },
                {
                  name: "Sécurité Hôtel",
                  icon: <ShieldCheck className="w-8 h-8 text-purple-400" />,
                  desc: "Security services for premier hospitality venues.",
                  avgSalary: "€20K - €30K",
                },
                {
                  name: "Housekeeper",
                  icon: <Sparkles className="w-8 h-8 text-cyan-400" />,
                  desc: "Professional housekeeping for luxury hotel chains.",
                  avgSalary: "€18K - €24K",
                },
                {
                  name: "Ouvrier Usine",
                  icon: <Factory className="w-8 h-8 text-purple-400" />,
                  desc: "Manufacturing and industrial factory labor roles.",
                  avgSalary: "€20K - €30K",
                },
              ].map((industry, index) => (
                <div
                  key={index}
                  onClick={() => navigateToPage("jobs")}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <div className="cube-wrap mb-8" onMouseEnter={triggerHoverOn} onMouseLeave={triggerHoverOff}>
                    <div className="cube">
                      <div className="cube-face cube-face-front flex flex-col gap-2">
                        {industry.icon}
                        <span className="font-space font-bold text-sm text-white uppercase tracking-wider">
                          {industry.name}
                        </span>
                      </div>
                      <div className="cube-face cube-face-back flex flex-col gap-1">
                        <span className="text-xs text-gray-400 uppercase tracking-widest font-space">Setup Package</span>
                        <span className="text-cyan-400 font-extrabold font-space text-lg">{industry.avgSalary}</span>
                      </div>
                      <div className="cube-face cube-face-right">
                        <span className="text-xs text-purple-400 font-space uppercase font-semibold">
                          SOVEREIGN EXPANSION
                        </span>
                      </div>
                      <div className="cube-face cube-face-left">
                        <span className="text-xs text-purple-400 font-space uppercase font-semibold">
                          SOVEREIGN EXPANSION
                        </span>
                      </div>
                      <div className="cube-face cube-face-top">
                        <span className="text-[10px] text-gray-500 font-space">EU CORE</span>
                      </div>
                      <div className="cube-face cube-face-bottom">
                        <span className="text-[10px] text-gray-500 font-space">EU CORE</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="font-space font-bold text-lg text-white tracking-wide uppercase transition-colors group-hover:text-cyan-400 mb-2">
                    {industry.name}
                  </h3>
                  <p className="text-sm text-gray-400 max-w-[220px] text-pretty">{industry.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Timeline */}
          <section className="py-24 bg-gradient-to-t from-transparent to-[#040914] px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-20">
                <span className="text-xs font-space tracking-widest text-cyan-400 uppercase font-semibold">
                  A SEAMLESS ONBOARDING PARADIGM
                </span>
                <h2 className="text-3xl md:text-5xl font-space font-extrabold text-white mt-3 uppercase">
                  THE RELOCATION TIMELINE
                </h2>
                <p className="text-gray-400 mt-4 text-pretty">
                  We control the entire pipeline from candidate profiling to first European paycheque. Watch our 6-step
                  roadmap unfold.
                </p>
              </div>

              <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 via-purple-600 to-cyan-500 -translate-y-1/2 z-0 opacity-45 hidden lg:block" />

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 relative z-10">
                  {[
                    { step: "01", title: "APPLY", desc: "Secure direct candidate profiling and digital passport mapping." },
                    { step: "02", title: "INTERVIEW", desc: "Secure panel meeting with leading European enterprise groups." },
                    { step: "03", title: "DOCUMENTS", desc: "Apostille certification and immediate licensing compliance support." },
                    { step: "04", title: "VISA ISSUANCE", desc: "Accelerated Identity Malta work licensing and travel authorization." },
                    { step: "05", title: "ARRIVAL", desc: "VIP shuttle reception at Malta airport (MLA) and immediate corporate housing." },
                    { step: "06", title: "WORK", desc: "Professional orientation, onboarding and Schengen tax residency setup." },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="glass-card p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between h-[220px] border border-white/5 hover:border-purple-500/40"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-space font-bold text-3xl text-cyan-400/50">{item.step}</span>
                        <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="font-space font-bold text-lg text-white mb-2 uppercase tracking-wider">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed text-pretty">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Statistics */}
          <section className="py-24 px-6 md:px-12 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <GlobalEarthScene highlightedCountry={selectedCountry} />
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10 text-center">
              {[
                { count: "15,000+", label: "GLOBAL WORKERS PLACED" },
                { count: "250+", label: "EUROPEAN ENTERPRISE PARTNERS" },
                { count: "97.8%", label: "SCHENGEN VISA APPROVALS" },
                { count: "18+", label: "SOURCING COUNTRIES WORLDWIDE" },
              ].map((stat, idx) => (
                <div key={idx} className="glass-card p-8 rounded-2xl border border-white/5 hover:border-cyan-400/20">
                  <div className="text-4xl md:text-5xl font-space font-extrabold text-white mb-2 tracking-tight">
                    {stat.count}
                  </div>
                  <div className="text-xs text-cyan-400 tracking-widest font-space font-semibold uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-24 px-6 md:px-12 bg-gradient-to-b from-transparent to-[#040914]">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-20">
                <span className="text-xs font-space tracking-widest text-cyan-400 uppercase font-semibold">
                  VERIFIED SUCCESS ECOSYSTEM
                </span>
                <h2 className="text-3xl md:text-5xl font-space font-extrabold text-white mt-3 uppercase">TESTIMONIALS</h2>
                <p className="text-gray-400 mt-4 text-pretty">
                  Hear from real executives and technical professionals who relocated with Welep Consulting.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    quote:
                      "The speed of transition was breathtaking. I had my visa sponsorship, employment package validated and flight booked in 42 days. Pure class.",
                    author: "Jean-Pierre Dupont",
                    role: "Software Architect relocated from Paris",
                    rating: 5,
                  },
                  {
                    quote:
                      "We hired 45 registered nurses via Welep Consulting within a single financial quarter. High talent vetting standard and zero organizational friction.",
                    author: "Dr. Elena Muscat",
                    role: "HR Director • Valletta Health Authority",
                    rating: 5,
                  },
                  {
                    quote:
                      "Moving to a new continent with a young family is stressful. Their local VIP welcome program, school matching guidance, and housing selection saved us.",
                    author: "Sameer Al-Fayed",
                    role: "Logistics Lead relocated from Dubai",
                    rating: 5,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="glass-card p-8 rounded-2xl relative border border-white/5 flex flex-col justify-between hover:scale-[1.03] transition-transform duration-300"
                  >
                    <div>
                      <div className="flex gap-1 mb-6">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                      <p className="text-gray-300 italic text-sm leading-relaxed text-pretty">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-8 pt-6 border-t border-white/5">
                      <div className="font-space font-bold text-white text-base">{item.author}</div>
                      <div className="text-xs text-cyan-400 mt-1">{item.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-space tracking-widest text-purple-400 uppercase font-semibold">FAQs</span>
              <h2 className="text-3xl md:text-5xl font-space font-extrabold text-white mt-3 uppercase">
                ANSWERS & SECRETS
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Is English enough to live and work in Malta?",
                  a: "Absolutely. English is an official language in Malta. All business transactions, government filings, school programs, and signs are in English.",
                },
                {
                  q: "How long does the entire relocation process take?",
                  a: "The entire relocation process from application submission to starting work typically takes between 6 and 8 months depending on the destination country and government processing times.",
                },
                {
                  q: "Do you offer full housing and relocation support?",
                  a: "Accommodation is provided only in Spain and Slovakia, not in Malta. For all destinations, clients only need to purchase a one-way flight ticket.",
                },
                {
                  q: "Are tax incentives applicable to specialized developers?",
                  a: "Yes, Malta offers highly lucrative flat tax rates of 15% for highly-qualified personnel under specific technical and maritime executive framework laws.",
                },
              ].map((faq, index) => (
                <div key={index} className="glass-card rounded-xl border border-white/5 overflow-hidden">
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    onMouseEnter={triggerHoverOn}
                    onMouseLeave={triggerHoverOff}
                    className="w-full p-6 text-left flex justify-between items-center font-space font-semibold text-white hover:text-cyan-400 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-400 transition-transform ${
                        activeFaq === index ? "rotate-180 text-cyan-400" : ""
                      }`}
                    />
                  </button>
                  {activeFaq === index && (
                    <div className="p-6 pt-0 text-sm text-gray-300 leading-relaxed border-t border-white/5 bg-white/[0.01]">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* DEALS PORTFOLIO PAGE */}
      {activePage === "jobs" && (
        <div className="pt-24 min-h-screen">
          <section className="relative py-20 px-6 md:px-12 max-w-7xl mx-auto text-center border-b border-white/5 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <GlobalEarthScene highlightedCountry={selectedCountry} />
            </div>

            <div className="relative z-10">
              <span className="text-xs font-space tracking-widest text-cyan-400 uppercase font-semibold">
                STRATEGIC IMMIGRATION & CORPORATE DEALS
              </span>
              <h1 className="text-4xl md:text-7xl font-space font-extrabold text-white mt-4 uppercase">
                DEALS PORTFOLIO
              </h1>
              <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-pretty">
                Sovereign relocation opportunities and strategic expansion plans with confirmed legal packages.
              </p>
            </div>
          </section>

          <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-space font-bold text-lg text-white uppercase flex items-center gap-2">
                    <Filter className="w-5 h-5 text-cyan-400" /> Filters
                  </h3>
                  <button
                    onClick={() => {
                      setDealCategory("All")
                      setSearchQuery("")
                    }}
                    className="text-xs text-purple-400 hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-space uppercase">Search Specific Keyword</label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="E.g. Venture, Slovakia..."
                    className="w-full px-4 py-2.5 rounded-lg bg-[#081321] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-space uppercase">Target Territory Hub</label>
                  <div className="space-y-1.5">
                    {["All", "Malta", "Spain", "Slovakia"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setDealCategory(cat)}
                        className={`w-full text-left px-3 py-2 rounded-md text-xs font-space uppercase tracking-wider transition-colors ${
                          dealCategory === cat
                            ? "bg-cyan-500/10 text-cyan-400 font-semibold"
                            : "text-gray-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {cat === "All" ? "All European Jurisdictions" : `${cat}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-6">
              {mockDeals
                .filter((deal) => (dealCategory === "All" ? true : deal.country === dealCategory))
                .filter((deal) =>
                  searchQuery === ""
                    ? true
                    : deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      deal.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      deal.country.toLowerCase().includes(searchQuery.toLowerCase()),
                )
                .map((deal) => (
                  <div
                    key={deal.id}
                    onClick={() => setActiveDealDetail(deal)}
                    onMouseEnter={triggerHoverOn}
                    onMouseLeave={triggerHoverOff}
                    className="glass-card p-8 rounded-2xl border border-white/5 cursor-pointer relative overflow-hidden group hover:shadow-[0_0_30px_rgba(0,212,255,0.06)]"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{deal.flag}</span>
                          <span className="px-2.5 py-1 rounded bg-cyan-400/10 text-cyan-400 font-space text-[10px] uppercase font-bold tracking-widest">
                            {deal.category}
                          </span>
                        </div>
                        <h3 className="font-space font-extrabold text-xl text-white mt-3 group-hover:text-cyan-400 transition-colors">
                          {deal.title}
                        </h3>
                        <p className="text-xs text-gray-400 mt-1">
                          {deal.company} • {deal.location}
                        </p>
                      </div>
                      <div className="text-right flex flex-col items-end">
                        <span className="text-lg font-space font-extrabold text-white">{deal.budget}</span>
                        <span className="text-xs text-purple-400 font-semibold mt-1">{deal.visa}</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed mb-6">{deal.description}</p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-6 text-xs text-gray-400">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-cyan-400" /> Complete Setup
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-purple-400" /> Sovereign Level Vetting
                        </span>
                      </div>
                      <span className="text-xs text-cyan-400 font-space font-bold uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all">
                        Consult Blueprint <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </section>

          {/* Deal Details Modal */}
          {activeDealDetail && (
            <div className="fixed inset-0 bg-[#02040A]/95 z-[9999] flex items-center justify-center p-6 overflow-y-auto">
              <div className="glass-card max-w-3xl w-full rounded-2xl border border-white/10 p-8 md:p-12 relative my-auto">
                <button
                  onClick={() => setActiveDealDetail(null)}
                  className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                  aria-label="Close deal details"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-3xl">{activeDealDetail.flag}</span>
                    <span className="px-3 py-1 rounded bg-cyan-400/10 text-cyan-400 font-space text-xs uppercase font-bold tracking-widest">
                      {activeDealDetail.category}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-4xl font-space font-extrabold text-white mt-4">
                    {activeDealDetail.title}
                  </h2>
                  <p className="text-sm text-gray-400 mt-1">
                    {activeDealDetail.company} • {activeDealDetail.location}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 bg-white/[0.01] p-6 rounded-xl border border-white/5">
                  <div>
                    <span className="text-xs text-gray-500 font-space uppercase">Compensation Value</span>
                    <div className="text-lg font-bold text-white mt-1">{activeDealDetail.budget}</div>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-space uppercase">Permit Pathway</span>
                    <div className="text-lg font-bold text-emerald-400 mt-1">{activeDealDetail.visa}</div>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-space uppercase">Target Territory</span>
                    <div className="text-lg font-bold text-white mt-1">{activeDealDetail.country}</div>
                  </div>
                </div>

                <div className="space-y-6 mb-8">
                  <div>
                    <h4 className="font-space font-bold text-white uppercase tracking-wider mb-2">Deal Architecture</h4>
                    <p className="text-sm text-gray-300 leading-relaxed text-pretty">{activeDealDetail.description}</p>
                  </div>

                  <div>
                    <h4 className="font-space font-bold text-white uppercase tracking-wider mb-3">Premium Deliverables</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {activeDealDetail.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setApplyModalOpen(true)
                    }}
                    className="flex-1 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-space font-bold text-sm tracking-wide hover:shadow-[0_0_25px_rgba(0,212,255,0.4)] transition-all duration-300"
                  >
                    Begin Acquisition Deal Vetting
                  </button>
                  <button
                    onClick={() => setActiveDealDetail(null)}
                    className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-space font-medium text-sm hover:bg-white/10 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Application Modal */}
          {applyModalOpen && (
            <div className="fixed inset-0 bg-black/95 z-[10000] flex items-center justify-center p-6">
              <div className="glass-card max-w-lg w-full rounded-2xl border border-white/10 p-8 relative">
                <button
                  onClick={() => setApplyModalOpen(false)}
                  className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white"
                  aria-label="Close application form"
                >
                  <X className="w-6 h-6" />
                </button>

                <h3 className="text-2xl font-space font-extrabold text-white mb-2 uppercase">
                  INITIATE SECURE TRANSACTION
                </h3>
                <p className="text-xs text-gray-400 mb-6 text-pretty">
                  Your parameters are fully encrypted and dispatched directly to Welep Consulting executive panels.
                </p>

                {formSubmitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto border border-emerald-500/25">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h4 className="font-space font-bold text-xl text-white">Acquisition Initialized</h4>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto text-pretty">
                      Vetting procedures started. Our senior advisory placement officer will connect in under 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleApplySubmit} className="space-y-4">
                    <div>
                      <label className="text-[10px] text-gray-400 font-space uppercase">
                        Full Corporate/Legal Name
                      </label>
                      <input
                        required
                        type="text"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="E.g. Alexandre Moreau / TechCorp International"
                        className="w-full px-4 py-3 rounded-lg bg-[#081321] border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-400 font-space uppercase">Direct Encrypted Email</label>
                      <input
                        required
                        type="email"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="E.g. alexandre@global.com"
                        className="w-full px-4 py-3 rounded-lg bg-[#081321] border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-400 font-space uppercase">
                        WhatsApp / Contact Telephone
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="E.g. +33 6 1234 5678"
                        className="w-full px-4 py-3 rounded-lg bg-[#081321] border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-400 font-space uppercase">
                        Strategic Plan / CV Cloud Link
                      </label>
                      <input
                        required
                        type="url"
                        placeholder="https://example.com/cv.pdf"
                        className="w-full px-4 py-3 rounded-lg bg-[#081321] border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-4 mt-4 rounded-full bg-cyan-400 text-black font-space font-bold text-sm tracking-wide hover:bg-cyan-300 hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all duration-300"
                    >
                      Begin Safe Transit Vetting
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ABOUT PAGE */}
      {activePage === "about" && (
        <div className="pt-24 min-h-screen">
          <section className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="absolute inset-0 pointer-events-none opacity-25">
              <GlobalEarthScene highlightedCountry={selectedCountry} />
            </div>

            <div className="lg:col-span-7 relative z-10">
              <span className="text-xs font-space tracking-widest text-cyan-400 uppercase font-semibold">
                ESTABLISHED GLOBAL LEGAL COMPLIANCE
              </span>
              <h1 className="text-4xl md:text-7xl font-space font-extrabold text-white mt-4 uppercase leading-none">
                WELEP CONSULTING
              </h1>
              <p className="text-gray-300 mt-6 text-lg leading-relaxed max-w-xl text-pretty">
                We are an international strategic mobility agency offering full legal service relocation parameters,
                fast-track visa sponsorships, and premium headhunting structures for EU & third-country nationals.
              </p>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="glass-card p-8 rounded-2xl border border-white/5 relative overflow-hidden">
                <div className="text-xl font-space font-bold text-white mb-6 uppercase tracking-wider">
                  Mission Statement
                </div>
                <p className="text-xs text-gray-400 leading-relaxed text-pretty">
                  &ldquo;To build a boundaryless professional ecosystem where international high-performing assets can
                  safely transit, settle and execute enterprise solutions in Valletta and Europe.&rdquo;
                </p>
              </div>
            </div>
          </section>

          <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "LUXURY TREATMENT",
                  desc: "No complex queues. We deploy elite counselors to handle your document processing, housing searches, and medical validation directly.",
                },
                {
                  title: "ENTERPRISE SCALE",
                  desc: "Working directly with the executive panels of Europe's leading brands to ensure absolute contract validity.",
                },
                {
                  title: "LEGAL INFALLIBILITY",
                  desc: "Our lawyers guarantee complete compliance with Identity Malta and EU standards to prevent delays or permit errors.",
                },
              ].map((value, idx) => (
                <div key={idx} className="glass-card p-8 rounded-2xl border border-white/5 hover:border-cyan-400/20">
                  <h3 className="font-space font-extrabold text-lg text-white mb-4 uppercase tracking-wider">
                    {value.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed text-pretty">{value.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="py-20 bg-[#040914] px-6 md:px-12 text-center">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-2xl md:text-4xl font-space font-extrabold text-white mb-12 uppercase">
                THE COLLABORATIVE ARCHITECTURE
              </h2>

              <div className="flex flex-col lg:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
                <div className="glass-card px-8 py-5 rounded-full border border-white/5 font-space font-semibold text-sm text-cyan-400 tracking-wider">
                  01. THE CLIENT SOURCING
                </div>
                <ChevronRight className="w-6 h-6 text-gray-600 rotate-90 lg:rotate-0" />
                <div className="glass-card px-8 py-5 rounded-full border border-white/5 font-space font-semibold text-sm text-purple-400 tracking-wider">
                  02. WELEP CONSULTING COMPLIANCE
                </div>
                <ChevronRight className="w-6 h-6 text-gray-600 rotate-90 lg:rotate-0" />
                <div className="glass-card px-8 py-5 rounded-full border border-white/5 font-space font-semibold text-sm text-cyan-400 tracking-wider">
                  03. IDENTITY MALTA VISA CLEARANCE
                </div>
                <ChevronRight className="w-6 h-6 text-gray-600 rotate-90 lg:rotate-0" />
                <div className="glass-card px-8 py-5 rounded-full border border-white/5 font-space font-semibold text-sm text-white tracking-wider">
                  04. SAFE LANDING & PLACEMENT
                </div>
              </div>
            </div>
          </section>

          <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-xs font-space tracking-widest text-cyan-400 uppercase font-semibold">
                OUR COMPLIANCE DIRECTORS
              </span>
              <h2 className="text-3xl md:text-5xl font-space font-extrabold text-white mt-3 uppercase">THE DIRECTORS</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { name: "Dr. Marc Borg", role: "Managing Partner & Immigration Attorney", grad: "University of Malta Law" },
                { name: "Sarah Chanteur", role: "Director of Talent Acquisition", grad: "HEC Paris Alumni" },
                { name: "Kenneth Galea", role: "Corporate Relocation Lead", grad: "London School of Economics" },
              ].map((member, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="w-44 h-44 rounded-full bg-gradient-to-tr from-[#081321] via-white/5 to-cyan-500/20 border border-white/10 flex items-center justify-center mb-6 shadow-inner relative overflow-hidden group-hover:border-cyan-400 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/10 to-transparent" />
                    <Users className="w-12 h-12 text-gray-400 group-hover:text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="font-space font-extrabold text-lg text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wider">
                    {member.name}
                  </h3>
                  <div className="text-xs text-cyan-400/80 mt-1 font-space">{member.role}</div>
                  <div className="text-[10px] text-gray-500 mt-2 font-mono uppercase">{member.grad}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="py-16 bg-[#040914] border-y border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
              <span className="text-xs font-space tracking-widest text-gray-500 uppercase">
                OFFICIAL RECRUITMENT PARTNERS FOR LEADING ARCHITECTURES
              </span>
            </div>

            <div className="flex gap-12 w-max animate-ticker">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex items-center gap-16">
                  {[
                    "ST. JAMES HOSPITALS",
                    "NEXUS TECH MALTA",
                    "GRAND HOTEL EXCELSIOR",
                    "ATLAS INFRASTRUCTURE",
                    "APEX DESIGN",
                    "VALLETTA MARINE",
                    "EUROPEAN GATEWAY GROUP",
                  ].map((brand, bIdx) => (
                    <span
                      key={bIdx}
                      className="font-space font-bold text-gray-500 text-lg md:text-xl tracking-widest uppercase hover:text-white transition-colors duration-200"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* CONTACT PAGE */}
      {activePage === "contact" && (
        <div className="pt-24 min-h-screen">
          <section className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <GlobalEarthScene highlightedCountry={selectedCountry} />
            </div>

            <div className="lg:col-span-5 relative z-10 space-y-8">
              <div>
                <span className="text-xs font-space tracking-widest text-cyan-400 uppercase font-semibold">
                  GLOBAL ADVISORY HUB
                </span>
                <h1 className="text-4xl md:text-6xl font-space font-extrabold text-white mt-4 uppercase leading-none">
                  INITIATE SECURE CONTACT
                </h1>
                <p className="text-gray-400 mt-4 leading-relaxed text-pretty">
                  Connect with our corporate legal counselors in Sliema, Valletta. Secure private channels ready for
                  file routing.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyan-400/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-space uppercase">Global Headquarters</div>
                    <div className="text-sm font-semibold text-white">V622+8CJ EL Yassmina, Ariana</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-400/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-space uppercase">Electronic Intake</div>
                    <div className="text-sm font-semibold text-white">welep.consulting@gmail.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyan-400/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-space uppercase">Direct Secure Hotline</div>
                    <div className="text-sm font-semibold text-white">+216 29 968 645</div>
                  </div>
                </div>

                <button
                  onClick={() => window.open("https://wa.me/21629968645", "_blank")}
                  className="mt-4 flex items-center gap-3 px-6 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-space text-sm font-bold hover:bg-emerald-500/20 transition-all w-full md:w-auto"
                >
                  <span className="text-xl">💬</span> Message on WhatsApp +216 29 968 645
                </button>
              </div>

              {/* Working Hours Module */}
              <div className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                      <Clock className="w-4 h-4" />
                    </div>
                    <h3 className="font-space font-bold text-white text-base uppercase tracking-wider">Working Hours</h3>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold tracking-widest uppercase flex items-center gap-1.5 ${
                      liveOpenStatus.open
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25"
                        : "bg-rose-500/10 text-rose-400 border border-rose-500/25"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        liveOpenStatus.open ? "bg-emerald-400 animate-pulse" : "bg-rose-400"
                      }`}
                    />
                    {liveOpenStatus.text}
                  </span>
                </div>

                <div className="space-y-3 font-space text-xs">
                  {[
                    { day: "Monday", hours: "8:00 AM - 3:00 PM", isClosed: false },
                    { day: "Tuesday", hours: "8:00 AM - 3:00 PM", isClosed: false },
                    { day: "Wednesday", hours: "8:00 AM - 3:00 PM", isClosed: false },
                    { day: "Thursday", hours: "8:00 AM - 3:00 PM", isClosed: false },
                    { day: "Friday", hours: "8:00 AM - 3:00 PM", isClosed: false },
                    { day: "Saturday", hours: "Closed", isClosed: true },
                    { day: "Sunday", hours: "Closed", isClosed: true },
                  ].map((sched) => (
                    <div
                      key={sched.day}
                      className={`flex justify-between items-center py-2 border-b border-white/[0.03] last:border-0 ${
                        sched.isClosed ? "text-gray-500" : "text-gray-300 hover:text-white transition-colors"
                      }`}
                    >
                      <span className="font-medium">{sched.day}</span>
                      <span className={`font-semibold ${sched.isClosed ? "font-normal tracking-wide" : "text-cyan-400"}`}>
                        {sched.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative z-10">
              <div className="glass-card p-8 md:p-12 rounded-2xl border border-white/5 space-y-6">
                <div className="text-xl font-space font-extrabold text-white uppercase tracking-wider">
                  SECURE TRANSACTION PORTAL
                </div>

                {formSubmitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="font-space font-bold text-xl text-white">Message Securely Relayed</h3>
                    <p className="text-xs text-gray-400 text-pretty">
                      Our diplomatic talent placement advisors will contact you in less than 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleApplySubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] text-gray-400 font-space uppercase">First Name</label>
                        <input
                          required
                          type="text"
                          placeholder="Jean"
                          className="w-full px-4 py-3 rounded-lg bg-[#081321] border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] text-gray-400 font-space uppercase">Last Name</label>
                        <input
                          required
                          type="text"
                          placeholder="Dupont"
                          className="w-full px-4 py-3 rounded-lg bg-[#081321] border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] text-gray-400 font-space uppercase">Intake Category</label>
                      <select className="w-full px-4 py-3 rounded-lg bg-[#081321] border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400">
                        <option>Business Owner / Corporate Partnerships</option>
                        <option>Job Seeker / Individual Relocation Pack</option>
                        <option>Sponsorship / General Inquiries</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] text-gray-400 font-space uppercase">Secure Message Transmission</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Detail your professional specifications or business hiring objectives..."
                        className="w-full px-4 py-3 rounded-lg bg-[#081321] border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-space font-bold text-sm tracking-wide hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      Initialize Safe Transit <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-[#010204] py-16 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <WelepLogoSVG className="w-10 h-10" />
              <div className="flex flex-col">
                <span className="font-space font-extrabold tracking-widest text-sm uppercase text-white leading-none">
                  WELEP
                </span>
                <span className="text-[8px] text-gray-400 tracking-widest uppercase font-space leading-none mt-1">
                  CONSULTING
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed text-pretty">
              We engineer global careers and relocation pipelines for high-performance assets into the European Union.
              Fully licensed by Identity Malta.
            </p>
          </div>

          <div>
            <h4 className="font-space font-bold text-xs tracking-widest text-white uppercase mb-4">Navigations</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-space uppercase">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors" onClick={() => navigateToPage("home")}>
                Home
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors" onClick={() => navigateToPage("jobs")}>
                Deals Portfolio
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors" onClick={() => navigateToPage("about")}>
                About
              </li>
              <li
                className="hover:text-cyan-400 cursor-pointer transition-colors"
                onClick={() => navigateToPage("contact")}
              >
                Contact
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-space font-bold text-xs tracking-widest text-white uppercase mb-4">Working Hours (CET)</h4>
            <div className="space-y-1.5 text-xs text-gray-400 font-space uppercase">
              <div className="flex justify-between max-w-[200px]">
                <span>Mon - Fri:</span>
                <span className="text-cyan-400 font-semibold">8:00 AM - 3:00 PM</span>
              </div>
              <div className="flex justify-between max-w-[200px] text-gray-600">
                <span>Saturday:</span>
                <span>Closed</span>
              </div>
              <div className="flex justify-between max-w-[200px] text-gray-600">
                <span>Sunday:</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-space font-bold text-xs tracking-widest text-white uppercase mb-4">Legal Frameworks</h4>
            <p className="text-xs text-gray-500 leading-relaxed mb-4 text-pretty">
              Our relocation practices adhere strictly to EU Migration codes and Identity Malta single permit guidelines.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-space font-bold tracking-wider uppercase">
              <Shield className="w-3.5 h-3.5" /> LICENSED BY IDENTITY MALTA
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-600 font-space uppercase">
          <div>© 2026 Welep Consulting • Code of Professional Ethics Verified.</div>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Relocation Compliance Standards</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
