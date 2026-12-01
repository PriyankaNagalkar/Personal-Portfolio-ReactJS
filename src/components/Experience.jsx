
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
                    <strong className="text-primary">Vue 2 (Options API) to Vue 3
                    (Composition API)</strong>, upgrading Element UI to Element Plus
                    and Vuex to Pinia, while improving application maintainability.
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
                    <strong className="text-white">legacy code refactoring and UI
                    optimization</strong>, contributing to a{" "}
                    <strong className="text-primary">25–30% reduction in UI defects.</strong>
                    {" "}Enhanced code quality using SonarQube and contributed to
                    an <strong className="text-white">AI-powered chatbot interface
                    using React.js.</strong>
                </>
            ]
        }
    ]

    return (
        <section
            id="experience"
            className="text-white py-16 md:py-20 relative overflow-hidden"
        >

            {/* Background Glow */}
            <div className="absolute top-20 right-0 w-72 h-72 bg-primary/10 blur-[120px] rounded-full" />

            <div className="max-w-5xl mx-auto px-5 md:px-8 lg:px-12 relative z-10">

                {/* Section Heading */}
                <div
                    className="text-center mb-14"
                    data-aos="fade-up"
                >
                    <p className="text-primary text-sm uppercase tracking-widest font-semibold mb-3">
                        Professional Journey
                    </p>

                    <h2 className="text-4xl md:text-5xl font-extrabold">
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
                        className="group bg-[#111a3e] border border-[#1f1641] rounded-2xl p-6 md:p-8 hover:border-primary/60 transition-all duration-300"
                    >

                        {/* Role and Company */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-7">

                            <div className="flex items-start gap-4">

                                <div className="shrink-0 w-14 h-14 rounded-xl bg-[#050816] border border-primary/20 flex items-center justify-center group-hover:border-primary transition-colors">
                                    <BriefcaseBusiness
                                        size={26}
                                        className="text-primary"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors">
                                        {exp.role}
                                    </h3>

                                    <div className="flex items-center gap-2 text-gray-400 text-sm mt-2">
                                        <Building2
                                            size={15}
                                            className="text-primary"
                                        />
                                        {exp.company}
                                    </div>
                                </div>

                            </div>

                            {/* Duration */}
                            <div className="flex items-center gap-2 text-sm text-gray-300 bg-[#050816] border border-gray-700 px-4 py-2.5 rounded-full w-fit">
                                <Calendar
                                    size={15}
                                    className="text-primary"
                                />
                                {exp.date}
                            </div>

                        </div>

                        <div className="border-t border-gray-700/60 my-6" />

                        {/* Responsibilities */}
                        <h4 className="text-lg font-semibold mb-6">
                            Key Responsibilities & Contributions
                        </h4>

                        <div className="space-y-5">

                            {exp.responsibilities.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2
                                        size={18}
                                        className="text-primary shrink-0 mt-1"
                                    />

                                    <p className="text-gray-400 text-sm md:text-base leading-relaxed">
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
