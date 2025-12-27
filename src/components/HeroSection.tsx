import { Button } from "@/components/ui/button"
import { Download, ArrowDown } from "lucide-react"
import { useTheme } from "@/App"

export function HeroSection() {
    const { theme } = useTheme()

    return (
        <section className="min-h-screen flex flex-col justify-center px-6 py-20 relative overflow-hidden">
            {/* Gradient background effects */}
            <div className={`absolute inset-0 pointer-events-none ${theme === "dark"
                    ? "bg-gradient-to-br from-blue-500/10 via-transparent to-emerald-500/5"
                    : "bg-gradient-to-br from-blue-100/50 via-transparent to-emerald-100/30"
                }`} />
            <div className={`absolute top-1/4 -left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none ${theme === "dark" ? "bg-blue-500/20" : "bg-blue-200/50"
                }`} />
            <div className={`absolute bottom-1/4 -right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none ${theme === "dark" ? "bg-emerald-500/10" : "bg-emerald-200/30"
                }`} />

            <div className="max-w-5xl mx-auto w-full relative z-10">
                {/* Status badge */}
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm mb-8 backdrop-blur-sm ${theme === "dark"
                        ? "border-slate-700 bg-slate-900/50 text-slate-400"
                        : "border-slate-200 bg-white/50 text-slate-600"
                    }`}>
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    Open to opportunities
                </div>

                {/* Main heading */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                    <span className={`bg-clip-text text-transparent ${theme === "dark"
                            ? "bg-gradient-to-r from-slate-50 via-slate-200 to-slate-400"
                            : "bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500"
                        }`}>
                        Building Intelligent
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent">
                        Systems.
                    </span>
                </h1>

                {/* Subheading */}
                <p className={`text-xl md:text-2xl mb-4 max-w-2xl ${theme === "dark" ? "text-slate-400" : "text-slate-600"
                    }`}>
                    Computer Science & AI Undergrad at{" "}
                    <span className={theme === "dark" ? "text-slate-200" : "text-slate-800"}>
                        Amrita Vishwa Vidyapeetham
                    </span>
                </p>

                {/* Stats highlight */}
                <div className="flex flex-wrap items-center gap-4 mb-10">
                    <div className="flex items-center gap-2">
                        <span className="text-3xl font-bold text-emerald-500">9.65</span>
                        <span className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>CGPA</span>
                    </div>
                    <div className={`w-px h-6 ${theme === "dark" ? "bg-slate-700" : "bg-slate-300"}`} />
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-blue-500">200+</span>
                        <span className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>Problems Solved</span>
                    </div>
                    <div className={`w-px h-6 ${theme === "dark" ? "bg-slate-700" : "bg-slate-300"}`} />
                    <div className="flex items-center gap-2">
                        <span className={`text-2xl font-bold ${theme === "dark" ? "text-slate-200" : "text-slate-800"}`}>AWS</span>
                        <span className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>Certified</span>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 mb-12">
                    <Button size="lg" className="group" asChild>
                        <a href="#projects">
                            View Projects
                            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                        </a>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                        <a
                            href="https://drive.google.com/file/d/1iGHTjeNTDMC5jjdfW84uyEm53PynlKPb/view?usp=drive_link"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Download className="w-4 h-4" />
                            Download Resume
                        </a>
                    </Button>
                </div>

                {/* Enhanced Social Links */}
                <div className="flex items-center gap-4">
                    <a
                        href="https://github.com/saimani1232"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 rounded-xl border transition-all duration-300 hover:scale-110 hover:-translate-y-1 group ${theme === "dark"
                                ? "border-slate-700 bg-slate-900/50 hover:border-slate-500 hover:bg-slate-800"
                                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 shadow-sm"
                            }`}
                    >
                        <svg className={`w-5 h-5 transition-colors ${theme === "dark" ? "text-slate-400 group-hover:text-slate-50" : "text-slate-600 group-hover:text-slate-900"
                            }`} viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                    </a>
                    <a
                        href="https://linkedin.com/in/sai-mani-macherla-5a16072a2"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 rounded-xl border transition-all duration-300 hover:scale-110 hover:-translate-y-1 ${theme === "dark"
                                ? "border-slate-700 bg-slate-900/50 hover:border-blue-500 hover:bg-blue-500/10"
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
                                ? "border-slate-700 bg-slate-900/50 hover:border-emerald-500 hover:bg-emerald-500/10"
                                : "border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50 shadow-sm"
                            }`}
                    >
                        <svg className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect width="20" height="16" x="2" y="4" rx="2" />
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                    </a>
                </div>

                {/* Info */}
                <div className={`mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm ${theme === "dark" ? "text-slate-500" : "text-slate-600"
                    }`}>
                    <span>📍 Guntur, India</span>
                    <span>📧 macherlasaimani@gmail.com</span>
                    <span>📱 +91 7095122012</span>
                </div>
            </div>
        </section>
    )
}
