
import { Calendar, CheckCircle, GraduationCap } from "lucide-react"

function Education() {

    const educationData = [
        {
            id: 1,
            degree: "Bachelor of Engineering",
            field: "Electrical Engineering",
            institution: "Sanmati Engineering College, Washim",
            duration: "2017 - 2021",
            details: "Completed Bachelor's degree in Electrical Engineering.",
            university: "SGBAU"
        },
        {
            id: 2,
            degree: "Diploma",
            field: "Electrical Engineering",
            institution: "Government Polytechnic College, Washim",
            duration: "2014 - 2017",
            details: "Completed Diploma in Electrical Engineering.",
            university: "MSBTE"
        }
    ]

    return (
        <section
            id="education"
            className="text-white pt-10 pb-12 sm:pb-16 md:pb-20 relative overflow-hidden scroll-mt-24"
        >
            <div className="max-w-5xl mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">

                {/* Heading */}
                <div
                    className="text-center mb-8 sm:mb-10 lg:mb-14"
                    data-aos="fade-up"
                >
                    <p className="text-primary text-xs sm:text-sm uppercase tracking-widest mb-3 font-semibold">
                        Learning Path
                    </p>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
                        Education.
                    </h2>
                </div>

                {/* Education Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">

                    {educationData.map((edu, index) => (
                        <div
                            key={edu.id}
                            className="group p-4 sm:p-5 lg:p-7 rounded-2xl bg-[#111a3e] border border-[#1f1641] hover:border-primary/60 hover:-translate-y-1 lg:hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/10 transition-all duration-500"
                            data-aos={index === 0 ? "fade-right" : "fade-left"}
                            data-aos-delay={index * 150}
                            data-aos-duration="800"
                        >

                            {/* Icon and Duration */}
                            <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">

                                <div className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#050816] border border-gray-700 flex items-center justify-center group-hover:border-primary/60 group-hover:scale-110 transition-all duration-300">
                                    <GraduationCap
                                        size={23}
                                        className="text-primary"
                                    />
                                </div>

                                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs bg-[#050816] border border-gray-700 px-2 sm:px-3 py-2 rounded-full group-hover:border-primary/50 transition-colors duration-300 whitespace-nowrap shrink-0">
                                    <Calendar size={13} className="text-primary shrink-0" />
                                    {edu.duration}
                                </div>

                            </div>

                            {/* Education Details */}
                            <h3 className="text-lg sm:text-xl font-bold mb-2 leading-snug group-hover:text-primary transition-colors duration-300">
                                {edu.degree}
                            </h3>

                            <p className="text-primary text-sm font-medium mb-3">
                                {edu.field}
                            </p>

                            <p className="text-gray-400 text-sm leading-relaxed mb-3">
                                {edu.institution}
                            </p>

                            <p className="text-gray-400 text-sm mb-4">
                                University / Board: {edu.university}
                            </p>

                            <p className="text-gray-300 text-sm leading-relaxed mb-5 sm:mb-6">
                                {edu.details}
                            </p>

                            <div className="border-t border-gray-700 pt-4 flex items-center gap-2 text-xs text-primary font-semibold">
                                <CheckCircle size={14} className="shrink-0" />
                                Successfully Completed
                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </section>
    )
}

export default Education
