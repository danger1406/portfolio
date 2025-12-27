import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, ExternalLink } from "lucide-react"
import { useTheme } from "@/App"

// Import existing images
import gestrobotImg from "@/assets/gestrobot.png"
import smartbiteImg from "@/assets/smartbite.png"

// Unsplash images for projects without local images (free to use)
const voicebridgeImg = "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&h=400&fit=crop" // Smart home/Alexa device
const melodexImg = "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=600&h=400&fit=crop" // Colorful music visualization
const stormsignalImg = "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=600&h=400&fit=crop" // Storm/lightning weather

const projects = [
    {
        title: "GestroBot",
        description: "Real-time gesture-controlled robot using computer vision for immersive 3D control experiences.",
        metric: "Accurate Hand Landmark Detection for 3D Control",
        tech: ["Python", "OpenCV", "MediaPipe", "Unreal Engine"],
        github: "https://github.com/saimani1232/GestroBot",
        live: null,
        image: gestrobotImg,
    },
    {
        title: "VoiceBridge",
        description: "Alexa-controlled IoT bridge connecting voice commands to simulated hardware environments.",
        metric: "99% Command Accuracy in Simulations",
        tech: ["AWS Lambda", "Alexa Skills Kit", "IoT"],
        github: "https://github.com/saimani1232/alexa-wokwi-bridge",
        live: "https://alexa-wokwi-bridge.onrender.com",
        image: voicebridgeImg,
    },
    {
        title: "Smart Bite",
        description: "Intelligent food waste management system with OCR-based expiry tracking and automated alerts.",
        metric: "Reduced Food Waste by 40% via Alerts",
        tech: ["Python", "Flask", "OCR", "SMTP"],
        github: "https://github.com/saimani1232/SmartBite",
        live: "https://smart-bite-beryl.vercel.app/",
        image: smartbiteImg,
    },
    {
        title: "Melodex",
        description: "Machine learning-powered music recommendation engine with advanced preference prediction.",
        metric: "Advanced Preference Prediction Algorithms",
        tech: ["Python", "Scikit-learn", "XGBoost"],
        github: "https://github.com/saimani1232/Melodex",
        live: null,
        image: melodexImg,
    },
    {
        title: "StormSignal",
        description: "Automated weather monitoring system delivering real-time rain alerts via email notifications.",
        metric: "Real-time Rain Alerts via Email",
        tech: ["Python", "Flask", "Weather API"],
        github: "https://github.com/saimani1232/Rain_Informer_Mailer",
        live: "https://rain-informer-mailer.onrender.com",
        image: stormsignalImg,
    },
]

export function ProjectsSection() {
    const { theme } = useTheme()

    return (
        <section id="projects" className={`px-6 py-20 ${theme === "dark" ? "bg-slate-900/30" : "bg-slate-100/50"
            }`}>
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="mb-12">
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
                    {projects.map((project, index) => (
                        <Card
                            key={index}
                            className={`group flex flex-col transition-all duration-300 hover:-translate-y-1 overflow-hidden ${theme === "dark"
                                    ? "hover:border-slate-600"
                                    : "hover:border-slate-300 hover:shadow-lg"
                                }`}
                        >
                            {/* Project Image */}
                            <div className={`relative h-48 overflow-hidden ${theme === "dark" ? "bg-slate-800" : "bg-slate-200"
                                }`}>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                {/* Overlay gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${theme === "dark" ? "from-slate-900" : "from-white"
                                    }`} />
                            </div>

                            <CardHeader className="flex-row items-start justify-between space-y-0 pb-2">
                                <CardTitle className={`text-xl font-bold group-hover:text-blue-500 transition-colors ${theme === "dark" ? "text-slate-50" : "text-slate-900"
                                    }`}>
                                    {project.title}
                                </CardTitle>
                                <div className="flex gap-2">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`p-2 rounded-md transition-colors ${theme === "dark" ? "hover:bg-slate-800" : "hover:bg-slate-100"
                                            }`}
                                        title="View on GitHub"
                                    >
                                        <Github className={`w-4 h-4 ${theme === "dark"
                                                ? "text-slate-400 hover:text-slate-50"
                                                : "text-slate-500 hover:text-slate-900"
                                            }`} />
                                    </a>
                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`p-2 rounded-md transition-colors ${theme === "dark" ? "hover:bg-slate-800" : "hover:bg-slate-100"
                                                }`}
                                            title="View Live Demo"
                                        >
                                            <ExternalLink className="w-4 h-4 text-slate-400 hover:text-emerald-500" />
                                        </a>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 pt-0">
                                <p className={`text-sm mb-4 ${theme === "dark" ? "text-slate-400" : "text-slate-600"
                                    }`}>{project.description}</p>
                                <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                                    <span className="text-emerald-500 text-sm font-medium">
                                        {project.metric}
                                    </span>
                                </div>
                            </CardContent>
                            <CardFooter className="flex-wrap gap-2">
                                {project.tech.map((tech, techIndex) => (
                                    <Badge key={techIndex} variant="secondary">
                                        {tech}
                                    </Badge>
                                ))}
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
