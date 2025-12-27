import { useState, useEffect, createContext, useContext } from "react"
import { HeroSection } from "@/components/HeroSection"
import { StatsGrid } from "@/components/StatsGrid"
import { ProjectsSection } from "@/components/ProjectsSection"
import { SkillsSection } from "@/components/SkillsSection"
import { ExperienceSection } from "@/components/ExperienceSection"
import { Heart, Sun, Moon } from "lucide-react"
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

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors ${theme === "dark"
      ? "bg-slate-950/80 border-slate-800/50"
      : "bg-white/80 border-slate-200"
      }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold">
          <span className="text-blue-500">Sai Mani</span>{" "}
          <span className={theme === "dark" ? "text-slate-50" : "text-slate-900"}>Kumar</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#projects"
            className={`text-sm transition-colors ${theme === "dark"
              ? "text-slate-400 hover:text-slate-50"
              : "text-slate-600 hover:text-slate-900"
              }`}
          >
            Projects
          </a>
          <a
            href="#skills"
            className={`text-sm transition-colors ${theme === "dark"
              ? "text-slate-400 hover:text-slate-50"
              : "text-slate-600 hover:text-slate-900"
              }`}
          >
            Skills
          </a>
          <a
            href="#experience"
            className={`text-sm transition-colors ${theme === "dark"
              ? "text-slate-400 hover:text-slate-50"
              : "text-slate-600 hover:text-slate-900"
              }`}
          >
            Experience
          </a>

          {/* Theme Toggle */}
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

          <a
            href="https://drive.google.com/file/d/1iGHTjeNTDMC5jjdfW84uyEm53PynlKPb/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Resume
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

  return (
    <footer className={`px-6 py-12 border-t transition-colors ${theme === "dark" ? "border-slate-800" : "border-slate-200"
      }`}>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-2xl font-bold">
              <span className="text-blue-500">Sai Mani</span>{" "}
              <span className={theme === "dark" ? "text-slate-50" : "text-slate-900"}>Kumar</span>
            </span>
            <p className={`text-sm ${theme === "dark" ? "text-slate-500" : "text-slate-600"}`}>
              Computer Science & AI @ Amrita Vishwa Vidyapeetham
            </p>
          </div>

          {/* Enhanced Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/saimani1232"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-xl border transition-all duration-300 hover:scale-110 hover:-translate-y-1 ${theme === "dark"
                ? "border-slate-700 bg-slate-900 hover:border-slate-500 hover:bg-slate-800"
                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 shadow-sm"
                }`}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/sai-mani-macherla-5a16072a2"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-xl border transition-all duration-300 hover:scale-110 hover:-translate-y-1 ${theme === "dark"
                ? "border-slate-700 bg-slate-900 hover:border-blue-500 hover:bg-blue-500/10"
                : "border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50 shadow-sm"
                }`}
            >
              <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="mailto:macherlasaimani@gmail.com"
              className={`p-3 rounded-xl border transition-all duration-300 hover:scale-110 hover:-translate-y-1 ${theme === "dark"
                ? "border-slate-700 bg-slate-900 hover:border-emerald-500 hover:bg-emerald-500/10"
                : "border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50 shadow-sm"
                }`}
            >
              <svg className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>

        <div className={`mt-8 pt-8 border-t text-center ${theme === "dark" ? "border-slate-800" : "border-slate-200"
          }`}>
          <p className={`text-sm flex items-center justify-center gap-1 ${theme === "dark" ? "text-slate-500" : "text-slate-600"
            }`}>
            Built with <Heart className="w-4 h-4 text-red-500" /> using React &
            Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [theme, setTheme] = useState<Theme>("dark")

  useEffect(() => {
    // Check for saved preference or system preference
    const savedTheme = localStorage.getItem("theme") as Theme
    if (savedTheme) {
      setTheme(savedTheme)
    }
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
