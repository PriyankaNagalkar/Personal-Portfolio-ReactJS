
import {
    Code2,
    Layers,
    Component,
    Wrench
} from "lucide-react"

function TechnicalSkills() {

    const skillGroups = [
        {
            id: 1,
            title: "Frontend Development",
            icon: Code2,
            skills: ["HTML", "CSS", "JavaScript", "React.js", "Vue.js"]
        },
        {
            id: 2,
            title: "State Management",
            icon: Layers,
            skills: ["Vuex", "Pinia"]
        },
        {
            id: 3,
            title: "UI Libraries",
            icon: Component,
            skills: ["Tailwind", "Element Plus", "Element UI", "Bootstrap"]
        },
        {
            id: 4,
            title: "Development Tools",
            icon: Wrench,
            skills: ["NPM", "SonarQube", "Git", "GitHub", "GitLab"]
        }
    ]

    return (
        <section
            id="skills"
            className="text-white py-12 sm:py-16 md:py-20 relative overflow-hidden scroll-mt-24"
        >
            {/* Background Glow */}
            <div className="absolute top-20 right-0 w-48 h-48 sm:w-72 sm:h-72 bg-primary/10 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-16 relative z-10">

                {/* Section Heading */}
                <div
                    className="text-center mb-8 sm:mb-10 lg:mb-14"
                    data-aos="fade-up"
                >
                    <p className="text-primary text-xs sm:text-sm uppercase tracking-widest font-semibold mb-3">
                        My Expertise
                    </p>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
                        Technical{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">
                            Skills.
                        </span>
                    </h2>

                    <p className="text-gray-400 text-sm sm:text-base mt-4 sm:mt-5 max-w-2xl mx-auto leading-relaxed">
                        Technologies and tools I use to build responsive,
                        scalable, and maintainable web applications.
                    </p>
                </div>

                {/* Skills Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">

                    {skillGroups.map((group, index) => {
                        const Icon = group.icon

                        return (
                            <div
                                key={group.id}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                                className="group bg-[#111a3e] border border-[#1f1641] rounded-2xl p-4 sm:p-5 lg:p-6 hover:border-primary/60 hover:-translate-y-2 transition-all duration-300"
                            >

                                {/* Icon */}
                                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#050816] border border-primary/20 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-primary/10 transition-colors duration-300">
                                    <Icon
                                        size={23}
                                        className="text-primary"
                                    />
                                </div>

                                {/* Category */}
                                <h3 className="text-base sm:text-lg font-bold mb-4 sm:mb-5 group-hover:text-primary transition-colors">
                                    {group.title}
                                </h3>

                                {/* Skills */}
                                <div className="flex flex-wrap gap-2">
                                    {group.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="text-xs sm:text-sm text-gray-300 bg-[#050816] border border-gray-700/60 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg hover:text-primary hover:border-primary/50 transition-all duration-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                            </div>
                        )
                    })}

                </div>
            </div>
        </section>
    )
}

export default TechnicalSkills
