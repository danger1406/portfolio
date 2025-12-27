import { Badge } from "@/components/ui/badge"
import { useTheme } from "@/App"

const skillCategories = [
    {
        title: "Languages",
        skills: ["Java", "Python", "C", "C++", "JavaScript", "SQL"],
        color: "text-blue-500",
    },
    {
        title: "AI / Data",
        skills: ["TensorFlow", "Scikit-learn", "Pandas", "XGBoost", "MediaPipe"],
        color: "text-emerald-500",
    },
    {
        title: "Web / Frameworks",
        skills: ["ReactJS", "Node.js", "Flask", "HTML/CSS"],
        color: "text-purple-500",
    },
    {
        title: "Tools & Cloud",
        skills: ["Git", "GitHub", "AWS Lambda", "VS Code", "Alexa Skills Kit"],
        color: "text-orange-500",
    },
    {
        title: "CS Core",
        skills: ["Data Structures", "OOP", "Operating Systems", "DBMS"],
        color: "text-slate-500",
    },
]

export function SkillsSection() {
    const { theme } = useTheme()

    return (
        <section className="px-6 py-20">
            <div className="max-w-5xl mx-auto">
                {/* Section Header */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">
                        <span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Technical</span>{" "}
                        <span className={theme === "dark" ? "text-slate-50" : "text-slate-900"}>Skills</span>
                    </h2>
                    <p className={`max-w-xl ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                        A comprehensive toolkit spanning languages, frameworks, and core CS concepts.
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="space-y-4">
                            <h3 className={`text-lg font-semibold ${category.color}`}>
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, skillIndex) => (
                                    <Badge
                                        key={skillIndex}
                                        variant="secondary"
                                        className="text-sm py-1.5 px-3"
                                    >
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
