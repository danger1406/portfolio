import { useState, useEffect, createContext, useContext } from "react"
import { HeroSection } from "@/components/HeroSection"
import { StatsGrid } from "@/components/StatsGrid"
import { ProjectsSection } from "@/components/ProjectsSection"
import { SkillsSection } from "@/components/SkillsSection"
import { ExperienceSection } from "@/components/ExperienceSection"
import { Sun, Moon, ArrowUpRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

// Theme context
type Theme = "light" | "dark"
const ThemeContext = createContext<{
  theme: Theme
  toggleTheme: () => void
}>({ theme: "dark", toggleTheme: () => { } })

export const useTheme = () => useContext(ThemeContext)

function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["projects", "skills", "experience"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            return
          }
        }
      }

      // If at the top of the page, no section is active
      if (window.scrollY < 300) {
        setActiveSection("")
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Check initial position
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#projects", label: "Projects", id: "projects" },
    { href: "#skills", label: "Skills", id: "skills" },
    { href: "#experience", label: "Experience", id: "experience" },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-all duration-300 ${theme === "dark"
      ? "bg-slate-950/80 border-slate-800/50"
      : "bg-white/80 border-slate-200"
      }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold group">
          <span className="text-blue-500 transition-colors group-hover:text-blue-400">Sai Mani</span>{" "}
          <span className={`transition-colors ${theme === "dark" ? "text-slate-50 group-hover:text-slate-200" : "text-slate-900 group-hover:text-slate-700"}`}>Kumar</span>
        </a>
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`
                relative text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 px-3 py-2
                ${activeSection === link.id
                  ? theme === "dark"
                    ? "text-blue-400"
                    : "text-blue-600"
                  : theme === "dark"
                    ? "text-slate-400 hover:text-slate-50"
                    : "text-slate-600 hover:text-slate-900"
                }
              `}
            >
              {link.label}
              {/* Active indicator */}
              <span className={`
                absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-blue-500 rounded-full
                transition-all duration-300
                ${activeSection === link.id ? "w-6 opacity-100" : "w-0 opacity-0"}
              `} />
            </a>
          ))}

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className={`rounded-full transition-all duration-300 hover:rotate-12 ${theme === "dark"
              ? "hover:bg-slate-800"
              : "hover:bg-slate-100"
              }`}
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600" />
            )}
          </Button>

          {/* Resume Button - Enhanced */}
          <a
            href="https://drive.google.com/file/d/1poW7qOdgEJhKr9AmrNZz6lkZWK9yR_qx/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/30"
          >
            {/* Animated gradient background */}
            <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-blue-600 to-cyan-500 bg-[length:200%_100%] animate-gradient-x" />
            {/* Shine effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <Download className="relative w-4 h-4 text-white" />
            <span className="relative text-white">Resume</span>
          </a>
        </div>

        {/* Mobile theme toggle */}
        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className={`rounded-full ${theme === "dark"
              ? "hover:bg-slate-800"
              : "hover:bg-slate-100"
              }`}
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600" />
            )}
          </Button>
        </div>
      </div>
    </nav>
  )
}

function Footer() {
  const { theme } = useTheme()

  const footerLinks = [
    {
      label: "View all projects on GitHub",
      href: "https://github.com/saimani1232",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
      color: theme === "dark" ? "hover:text-slate-50" : "hover:text-slate-900",
    },
    {
      label: "Connect on LinkedIn",
      href: "https://linkedin.com/in/sai-mani-macherla-5a16072a2",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      color: "hover:text-blue-500",
    },
    {
      label: "Send me an email",
      href: "mailto:macherlasaimani@gmail.com",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
      color: "hover:text-emerald-500",
    },
  ]

  return (
    <footer className={`px-6 py-16 transition-colors ${theme === "dark"
      ? "bg-slate-900/50"
      : "bg-slate-100"
      }`}>
      <div className="max-w-5xl mx-auto">
        {/* Main footer content */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className={theme === "dark" ? "text-slate-50" : "text-slate-900"}>Let's </span>
            <span className="text-blue-500">Connect</span>
          </h2>
          <p className={`text-lg max-w-md mx-auto ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
            Open to opportunities in AI, ML, and Full-Stack Development
          </p>
        </div>

        {/* Styled Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          {footerLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className={`
                group flex items-center gap-3 px-6 py-3 rounded-xl
                border transition-all duration-300
                hover:-translate-y-1 hover:shadow-lg
                ${theme === "dark"
                  ? "border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:border-slate-600"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-slate-300 shadow-sm"
                }
                ${link.color}
              `}
            >
              <span className="transition-transform duration-300 group-hover:scale-110">
                {link.icon}
              </span>
              <span className="font-medium">{link.label}</span>
              <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className={`border-t ${theme === "dark" ? "border-slate-800" : "border-slate-200"}`} />

        {/* Bottom section */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xl font-bold">
              <span className="text-blue-500">Sai Mani</span>{" "}
              <span className={theme === "dark" ? "text-slate-50" : "text-slate-900"}>Kumar</span>
            </span>
            <p className={`text-sm ${theme === "dark" ? "text-slate-500" : "text-slate-600"}`}>
              Computer Science & AI @ Amrita Vishwa Vidyapeetham
            </p>
          </div>

          <p className={`text-sm ${theme === "dark" ? "text-slate-600" : "text-slate-500"}`}>
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

function App() {
  // Default to dark mode
  const [theme, setTheme] = useState<Theme>("dark")

  useEffect(() => {
    // Only check localStorage, default is already dark
    const savedTheme = localStorage.getItem("theme") as Theme
    if (savedTheme) {
      setTheme(savedTheme)
    }
    // If no saved theme, it stays dark (the default)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`${theme === "light" ? "light" : ""} min-h-screen transition-colors duration-300 ${theme === "dark"
        ? "bg-slate-950 text-slate-50"
        : "bg-slate-50 text-slate-900"
        }`}>
        <Navbar />
        <main className="pt-16">
          <HeroSection />
          <StatsGrid />
          <div id="projects">
            <ProjectsSection />
          </div>
          <div id="skills">
            <SkillsSection />
          </div>
          <div id="experience">
            <ExperienceSection />
          </div>
        </main>
        <Footer />
      </div>
    </ThemeContext.Provider>
  )
}

export default App
