import { Card, CardContent } from "@/components/ui/card"
import { Code2, Award, FlaskConical, Star } from "lucide-react"
import { useTheme } from "@/App"

const stats = [
    {
        icon: Code2,
        value: "200+",
        label: "Problems Solved",
        description: "LeetCode, HackerRank, CodeChef",
        accent: "text-blue-500",
        bgAccent: "bg-blue-500/10",
    },
    {
        icon: Award,
        value: "AWS",
        label: "Certified Cloud Practitioner",
        description: "Amazon Web Services",
        accent: "text-orange-500",
        bgAccent: "bg-orange-500/10",
    },
    {
        icon: FlaskConical,
        value: "Research",
        label: "Battery RUL Prediction",
        description: "Boosting Algorithms",
        accent: "text-emerald-500",
        bgAccent: "bg-emerald-500/10",
    },
    {
        icon: Star,
        value: "5-Star",
        label: "HackerRank Rating",
        description: "Python & Java",
        accent: "text-yellow-500",
        bgAccent: "bg-yellow-500/10",
    },
]

export function StatsGrid() {
    const { theme } = useTheme()

    return (
        <section className="px-6 py-20">
            <div className="max-w-5xl mx-auto">
                {/* Section Header */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">
                        <span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Key</span>{" "}
                        <span className={theme === "dark" ? "text-slate-50" : "text-slate-900"}>Achievements</span>
                    </h2>
                    <p className={`max-w-xl ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                        Highlights from my academic and competitive programming journey.
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat, index) => (
                        <Card
                            key={index}
                            className={`group transition-all duration-300 hover:-translate-y-1 ${theme === "dark"
                                    ? "hover:border-slate-600"
                                    : "hover:border-slate-300 hover:shadow-lg"
                                }`}
                        >
                            <CardContent className="p-6">
                                <div
                                    className={`w-12 h-12 rounded-lg ${stat.bgAccent} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                                >
                                    <stat.icon className={`w-6 h-6 ${stat.accent}`} />
                                </div>
                                <div className={`text-2xl font-bold ${stat.accent} mb-1`}>
                                    {stat.value}
                                </div>
                                <div className={`font-medium mb-1 ${theme === "dark" ? "text-slate-200" : "text-slate-800"}`}>
                                    {stat.label}
                                </div>
                                <div className={`text-sm ${theme === "dark" ? "text-slate-500" : "text-slate-600"}`}>
                                    {stat.description}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Additional certifications */}
                <div className="mt-8 flex flex-wrap gap-3">
                    <div className={`px-4 py-2 rounded-lg border text-sm ${theme === "dark"
                            ? "bg-slate-900 border-slate-800"
                            : "bg-white border-slate-200 shadow-sm"
                        }`}>
                        <span className={theme === "dark" ? "text-slate-400" : "text-slate-600"}>NPTEL Elite:</span>{" "}
                        <span className={theme === "dark" ? "text-slate-200" : "text-slate-800"}>Joy of Computing using Python</span>
                    </div>
                    <div className={`px-4 py-2 rounded-lg border text-sm ${theme === "dark"
                            ? "bg-slate-900 border-slate-800"
                            : "bg-white border-slate-200 shadow-sm"
                        }`}>
                        <span className={theme === "dark" ? "text-slate-400" : "text-slate-600"}>CGPA:</span>{" "}
                        <span className="text-emerald-500 font-semibold">9.65 / 10.0</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
