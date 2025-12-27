import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, GraduationCap } from "lucide-react"
import { useTheme } from "@/App"

const experiences = [
    {
        type: "work",
        title: "Web Development Intern",
        company: "Teachnook",
        period: "Aug - Sep 2024",
        description:
            "Built a full-featured blog application using React and JavaScript, implementing modern UI patterns and state management.",
        skills: ["React", "JavaScript", "Web Development"],
    },
    {
        type: "research",
        title: "Research Project",
        company: "Battery Remaining Useful Life Using Boosting",
        period: "Ongoing",
        description:
            "Developing machine learning models using boosting algorithms to predict battery degradation and remaining useful life for energy storage systems.",
        skills: ["Machine Learning", "Python", "XGBoost", "Data Analysis"],
    },
]

export function ExperienceSection() {
    const { theme } = useTheme()

    return (
        <section className={`px-6 py-20 ${theme === "dark" ? "bg-slate-900/30" : "bg-slate-100/50"
            }`}>
            <div className="max-w-5xl mx-auto">
                {/* Section Header */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">
                        <span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Experience &</span>{" "}
                        <span className={theme === "dark" ? "text-slate-50" : "text-slate-900"}>Research</span>
                    </h2>
                    <p className={`max-w-xl ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                        Professional experience and academic research contributions.
                    </p>
                </div>

                {/* Timeline */}
                <div className="space-y-6">
                    {experiences.map((exp, index) => (
                        <Card
                            key={index}
                            className={`group transition-all duration-300 ${theme === "dark"
                                    ? "hover:border-slate-600"
                                    : "hover:border-slate-300 hover:shadow-lg"
                                }`}
                        >
                            <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row md:items-start gap-4">
                                    {/* Icon */}
                                    <div
                                        className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${exp.type === "work"
                                                ? "bg-blue-500/10"
                                                : "bg-emerald-500/10"
                                            }`}
                                    >
                                        {exp.type === "work" ? (
                                            <Briefcase className="w-6 h-6 text-blue-500" />
                                        ) : (
                                            <GraduationCap className="w-6 h-6 text-emerald-500" />
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1">
                                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                                            <h3 className={`text-xl font-semibold ${theme === "dark" ? "text-slate-50" : "text-slate-900"
                                                }`}>
                                                {exp.title}
                                            </h3>
                                            <span className={`text-sm px-3 py-1 rounded-full w-fit ${theme === "dark"
                                                    ? "text-slate-500 bg-slate-800"
                                                    : "text-slate-600 bg-slate-200"
                                                }`}>
                                                {exp.period}
                                            </span>
                                        </div>
                                        <p className="text-blue-500 font-medium mb-3">
                                            {exp.company}
                                        </p>
                                        <p className={`mb-4 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                                            {exp.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {exp.skills.map((skill, skillIndex) => (
                                                <Badge key={skillIndex} variant="secondary">
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
