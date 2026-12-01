
import {
    BriefcaseBusiness,
    Building2,
    Calendar,
    CheckCircle2
} from "lucide-react"

function Experience() {

    const experiences = [
        {
            id: 1,
            role: "Software Engineering Specialist",
            company: "Dassault Systèmes",
            date: "Feb 2022 - Present",
            responsibilities: [
                <>
                    Developed scalable and responsive frontend features using{" "}
                    <strong className="text-white">React.js and Vue.js</strong>,
                    building reusable components, leveraging React Hooks, and
                    implementing dynamic forms, validation, and workflow logic
                    using <strong className="text-primary">Element UI and Vuex.</strong>
                </>,
                <>
                    Modernized legacy applications by migrating{" "}
                    <strong className="text-primary">Vue 2 (Options API) to Vue 3 (Composition API)</strong>,
                    upgrading Element UI to Element Plus and Vuex to Pinia,
                    while improving application maintainability.
                </>,
                <>
                    Integrated <strong className="text-primary">RESTful APIs</strong>
                    {" "}and handled asynchronous operations using JavaScript
                    Promises and async/await. Managed end-to-end frontend
                    development, including requirement analysis, implementation,
                    testing, bug fixing, and production support.
                </>,
                <>
                    Improved application performance and stability through{" "}
                    <strong className="text-white">legacy code refactoring and UI optimization</strong>,
                    contributing to a{" "}
                    <strong className="text-primary">25–30% reduction in UI defects.</strong>
                    {" "}Enhanced code quality using SonarQube and contributed to
                    an <strong className="text-white">AI-powered chatbot interface using React.js.</strong>
                </>
            ]
        }
    ]

    return (
        <section
            id="experience"
            className="text-white py-12 sm:py-16 md:py-20 relative overflow-hidden scroll-mt-24"
        >

            {/* Background Glow */}
            <div className="absolute top-20 right-0 w-48 h-48 sm:w-72 sm:h-72 bg-primary/10 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-5xl mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">

                {/* Section Heading */}
                <div 
                    className="text-center mb-8 sm:mb-10 lg:mb-14"
                    data-aos="fade-up"
                >
                    <p className="text-primary text-xs sm:text-sm uppercase tracking-widest font-semibold mb-3">
                        Professional Journey
                    </p>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
                        Work{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">
                            Experience.
                        </span>
                    </h2>
                </div>

                {/* Experience Card */}
                {experiences.map((exp) => (
                    <div
                        key={exp.id}
                        data-aos="fade-up"
                        data-aos-delay="150"
                        className="group bg-[#111a3e] border border-[#1f1641] rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 hover:border-primary/60 transition-all duration-300"
                    >

                        {/* Role and Company */}
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-5 mb-6 sm:mb-7">

                            <div className="flex items-start gap-3 sm:gap-4 min-w-0">

                                <div className="shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-[#050816] border border-primary/20 flex items-center justify-center group-hover:border-primary transition-colors">
                                    <BriefcaseBusiness
                                        size={22}
                                        className="text-primary sm:hidden"
                                    />
                                    <BriefcaseBusiness
                                        size={26}
                                        className="text-primary hidden sm:block"
                                    />
                                </div>

                                <div className="min-w-0">
                                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors leading-snug">
                                        {exp.role}
                                    </h3>

                                    <div className="flex items-center gap-2 text-gray-400 text-sm mt-2">
                                        <Building2
                                            size={15}
                                            className="text-primary shrink-0"
                                        />
                                        <span>{exp.company}</span>
                                    </div>
                                </div>

                            </div>

                            {/* Duration */}
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-300 bg-[#050816] border border-gray-700 px-3 sm:px-4 py-2.5 rounded-full w-fit">
                                <Calendar
                                    size={15}
                                    className="text-primary shrink-0"
                                />
                                <span>{exp.date}</span>
                            </div>

                        </div>

                        <div className="border-t border-gray-700/60 my-5 sm:my-6" />

                        {/* Responsibilities */}
                        <h4 className="text-base sm:text-lg font-semibold mb-5 sm:mb-6">
                            Key Responsibilities & Contributions
                        </h4>

                        <div className="space-y-4 sm:space-y-5">

                            {exp.responsibilities.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-2.5 sm:gap-3"
                                >
                                    <CheckCircle2
                                        size={18}
                                        className="text-primary shrink-0 mt-1"
                                    />

                                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed min-w-0">
                                        {item}
                                    </p>
                                </div>
                            ))}

                        </div>

                    </div>
                ))}

            </div>
        </section>
    )
}

export default Experience
