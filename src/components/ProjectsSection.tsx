import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, ExternalLink } from "lucide-react"
import { useTheme } from "@/App"

// Import existing images
import gestrobotImg from "@/assets/gestrobot.png"
import smartbiteImg from "@/assets/smartbite.png"

// Unsplash images for projects without local images (free to use)
const voicebridgeImg = "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&h=400&fit=crop"
const melodexImg = "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=600&h=400&fit=crop"
const stormsignalImg = "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=600&h=400&fit=crop"

// Each project has a unique accent color
const projects = [
    {
        title: "GestroBot",
        description: "Real-time gesture-controlled robot using computer vision for immersive 3D control experiences.",
        metric: "Accurate Hand Landmark Detection for 3D Control",
        tech: ["Python", "OpenCV", "MediaPipe", "Unreal Engine"],
        github: "https://github.com/saimani1232/GestroBot",
        live: null,
        image: gestrobotImg,
        color: "cyan",
    },
    {
        title: "VoiceBridge",
        description: "Alexa-controlled IoT bridge connecting voice commands to simulated hardware environments.",
        metric: "99% Command Accuracy in Simulations",
        tech: ["AWS Lambda", "Alexa Skills Kit", "IoT"],
        github: "https://github.com/saimani1232/alexa-wokwi-bridge",
        live: "https://alexa-wokwi-bridge.onrender.com",
        image: voicebridgeImg,
        color: "blue",
    },
    {
        title: "Smart Bite",
        description: "Intelligent food waste management system with OCR-based expiry tracking and automated alerts.",
        metric: "Reduced Food Waste by 40% via Alerts",
        tech: ["Python", "Flask", "OCR", "SMTP"],
        github: "https://github.com/saimani1232/SmartBite",
        live: "https://smart-bite-beryl.vercel.app/",
        image: smartbiteImg,
        color: "emerald",
    },
    {
        title: "Melodex",
        description: "Machine learning-powered music recommendation engine with advanced preference prediction.",
        metric: "Advanced Preference Prediction Algorithms",
        tech: ["Python", "Scikit-learn", "XGBoost"],
        github: "https://github.com/saimani1232/Melodex",
        live: null,
        image: melodexImg,
        color: "purple",
    },
    {
        title: "StormSignal",
        description: "Automated weather monitoring system delivering real-time rain alerts via email notifications.",
        metric: "Real-time Rain Alerts via Email",
        tech: ["Python", "Flask", "Weather API"],
        github: "https://github.com/saimani1232/Rain_Informer_Mailer",
        live: "https://rain-informer-mailer.onrender.com",
        image: stormsignalImg,
        color: "orange",
    },
]

// Get inline styles for colored shadows (more visible)
const getColorStyles = (color: string, isHovered: boolean) => {
    if (!isHovered) return {}

    const shadowColors: Record<string, string> = {
        cyan: "0 20px 40px -10px rgba(6, 182, 212, 0.5), 0 10px 20px -5px rgba(6, 182, 212, 0.3)",
        blue: "0 20px 40px -10px rgba(59, 130, 246, 0.5), 0 10px 20px -5px rgba(59, 130, 246, 0.3)",
        emerald: "0 20px 40px -10px rgba(16, 185, 129, 0.5), 0 10px 20px -5px rgba(16, 185, 129, 0.3)",
        purple: "0 20px 40px -10px rgba(168, 85, 247, 0.5), 0 10px 20px -5px rgba(168, 85, 247, 0.3)",
        orange: "0 20px 40px -10px rgba(249, 115, 22, 0.5), 0 10px 20px -5px rgba(249, 115, 22, 0.3)",
    }

    return { boxShadow: shadowColors[color] || shadowColors.blue }
}

// Get title hover color
const getTitleColor = (color: string) => {
    const colors: Record<string, string> = {
        cyan: "text-cyan-400",
        blue: "text-blue-400",
        emerald: "text-emerald-400",
        purple: "text-purple-400",
        orange: "text-orange-400",
    }
    return colors[color] || "text-blue-400"
}

// Get border color for hover
const getBorderColor = (color: string) => {
    const colors: Record<string, string> = {
        cyan: "border-cyan-500",
        blue: "border-blue-500",
        emerald: "border-emerald-500",
        purple: "border-purple-500",
        orange: "border-orange-500",
    }
    return colors[color] || "border-blue-500"
}

import { useState } from "react"

export function ProjectsSection() {
    const { theme } = useTheme()
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

    return (
        <section id="projects" className={`px-6 py-20 ${theme === "dark" ? "bg-slate-900/30" : "bg-slate-100/50"
            }`}>
            <div className="max-w-6xl mx-auto">
                {/* Section Header with animation */}
                <div className="mb-12 animate-fade-in">
                    <h2 className="text-3xl font-bold mb-4">
                        <span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Featured</span>{" "}
                        <span className={theme === "dark" ? "text-slate-50" : "text-slate-900"}>Projects</span>
                    </h2>
                    <p className={`max-w-xl ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                        A collection of projects showcasing my expertise in AI, IoT, and full-stack development.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => {
                        const isHovered = hoveredIndex === index
                        const titleColorClass = getTitleColor(project.color)
                        const borderColorClass = getBorderColor(project.color)

                        return (
                            <div
                                key={index}
                                className="group"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                style={{
                                    animationDelay: `${index * 100}ms`,
                                }}
                            >
                                <Card
                                    className={`
                    flex flex-col h-full overflow-hidden
                    transition-all duration-500 ease-out
                    ${isHovered ? `border-2 ${borderColorClass} -translate-y-3 scale-[1.02]` : 'border translate-y-0 scale-100'}
                    ${theme === "dark" ? "border-slate-700" : "border-slate-200"}
                  `}
                                    style={getColorStyles(project.color, isHovered)}
                                >
                                    {/* Project Image - Fixed height with zoom animation */}
                                    <div className={`relative h-44 overflow-hidden flex-shrink-0 ${theme === "dark" ? "bg-slate-800" : "bg-slate-200"
                                        }`}>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className={`
                        w-full h-full object-cover
                        transition-all duration-700 ease-out
                        ${isHovered ? 'scale-110 brightness-110' : 'scale-100 brightness-100'}
                      `}
                                        />
                                        {/* Animated overlay gradient */}
                                        <div className={`
                      absolute inset-0 bg-gradient-to-t via-transparent to-transparent
                      transition-opacity duration-500
                      ${theme === "dark" ? "from-slate-900" : "from-white"}
                      ${isHovered ? "opacity-40" : "opacity-60"}
                    `} />

                                        {/* Glow effect on hover */}
                                        <div className={`
                      absolute inset-0 opacity-0 transition-opacity duration-500
                      ${isHovered ? 'opacity-20' : ''}
                      bg-gradient-to-br from-transparent via-white to-transparent
                    `} />
                                    </div>

                                    {/* Card Header */}
                                    <CardHeader className="flex-row items-start justify-between space-y-0 pb-2 flex-shrink-0">
                                        <CardTitle className={`
                      text-lg font-bold transition-all duration-300
                      ${theme === "dark" ? "text-slate-50" : "text-slate-900"}
                      ${isHovered ? titleColorClass : ''}
                    `}>
                                            {project.title}
                                        </CardTitle>
                                        <div className="flex gap-1 flex-shrink-0">
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`
                          p-1.5 rounded-md transition-all duration-300
                          ${theme === "dark" ? "hover:bg-slate-800" : "hover:bg-slate-100"}
                          ${isHovered ? 'scale-110' : 'scale-100'}
                        `}
                                                title="View on GitHub"
                                            >
                                                <Github className={`w-4 h-4 transition-colors duration-300 ${theme === "dark"
                                                        ? "text-slate-400 hover:text-slate-50"
                                                        : "text-slate-500 hover:text-slate-900"
                                                    }`} />
                                            </a>
                                            {project.live && (
                                                <a
                                                    href={project.live}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`
                            p-1.5 rounded-md transition-all duration-300
                            ${theme === "dark" ? "hover:bg-slate-800" : "hover:bg-slate-100"}
                            ${isHovered ? 'scale-110' : 'scale-100'}
                          `}
                                                    title="View Live Demo"
                                                >
                                                    <ExternalLink className="w-4 h-4 text-emerald-500" />
                                                </a>
                                            )}
                                        </div>
                                    </CardHeader>

                                    {/* Card Content */}
                                    <CardContent className="flex-1 pt-0 flex flex-col">
                                        <p className={`text-sm mb-4 line-clamp-2 transition-colors duration-300 ${theme === "dark" ? "text-slate-400" : "text-slate-600"
                                            }`}>{project.description}</p>

                                        {/* Metric box with pulse animation on hover */}
                                        <div className={`
                      mt-auto p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20
                      transition-all duration-300
                      ${isHovered ? 'bg-emerald-500/20 border-emerald-500/40' : ''}
                    `}>
                                            <span className="text-emerald-500 text-xs font-medium line-clamp-1">
                                                {project.metric}
                                            </span>
                                        </div>
                                    </CardContent>

                                    {/* Card Footer */}
                                    <CardFooter className="flex-wrap gap-1.5 pt-0 flex-shrink-0">
                                        {project.tech.map((tech, techIndex) => (
                                            <Badge
                                                key={techIndex}
                                                variant="secondary"
                                                className={`
                          text-xs px-2 py-0.5 transition-all duration-300
                          ${isHovered ? 'scale-105' : 'scale-100'}
                        `}
                                                style={{
                                                    transitionDelay: `${techIndex * 50}ms`
                                                }}
                                            >
                                                {tech}
                                            </Badge>
                                        ))}
                                    </CardFooter>
                                </Card>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
