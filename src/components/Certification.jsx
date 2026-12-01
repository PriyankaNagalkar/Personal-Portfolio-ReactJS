
import {
    Award,
    Calendar,
    ExternalLink,
    ShieldCheck,
    GraduationCap
} from "lucide-react"

import certificateImage from "../assets/newton-certificate.webp"

function CertificationsSection() {

    const certification = {
        title: "Full Stack Web Development",
        organization: "Newton School",
        date: "13 March 2022",
        description:
            "Successfully completed a 6-month Full Stack Web Development program covering HTML, CSS, JavaScript, React.js, Element UI, Element Plus and Bootstrap."
    }

    return (
        <section
            className="text-white py-12 sm:py-16 md:py-20 overflow-hidden scroll-mt-24"
            id="certificates"
        >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 lg:px-12">

                {/* Section Heading */}
                <div
                    className="text-center mb-8 sm:mb-10 lg:mb-12"
                    data-aos="fade-up"
                >
                    <p className="text-primary text-xs sm:text-sm uppercase tracking-widest mb-3 font-semibold">
                        Achievements
                    </p>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
                        Certifications.
                    </h2>
                </div>

                {/* Certification Card */}
                <div
                    className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center bg-[#111a3e] border border-[#1f1641] p-5 sm:p-6 lg:p-8 rounded-2xl group hover:border-primary/60 hover:-translate-y-1 hover:shadow-[0_0_20px_-5px_rgba(6,162,194,0.2)] transition-all duration-500"
                    data-aos="zoom-in"
                    data-aos-duration="800"
                >

                    {/* Left Content */}
                    <div className="min-w-0">

                        <div className="flex items-center gap-3 mb-5 sm:mb-6">

                            <div className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#050816] border border-gray-700 flex items-center justify-center group-hover:border-primary/60 transition-colors duration-300">
                                <Award
                                    size={24}
                                    className="text-primary"
                                />
                            </div>

                            <span className="text-primary text-xs sm:text-sm font-semibold">
                                Certificate of Achievement
                            </span>

                        </div>

                        {/* Organization and Date */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mb-5 text-xs text-gray-400">

                            <span className="flex items-center gap-2">
                                <ShieldCheck
                                    size={15}
                                    className="text-primary shrink-0"
                                />
                                {certification.organization}
                            </span>

                            <span className="flex items-center gap-2">
                                <Calendar
                                    size={15}
                                    className="text-primary shrink-0"
                                />
                                {certification.date}
                            </span>

                        </div>

                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 leading-snug group-hover:text-primary transition-colors duration-300">
                            {certification.title}
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            {certification.description}
                        </p>

                        <div className="flex items-center gap-2 text-xs sm:text-sm text-primary font-semibold mb-6 sm:mb-7">
                            <GraduationCap size={17} className="shrink-0" />
                            Successfully Completed
                        </div>

                        <a
                            href={certificateImage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
                        >
                            View Certificate
                            <ExternalLink size={15} />
                        </a>

                    </div>

                    {/* Right Certificate Preview */}
                    <div className="relative w-full min-w-0">

                        <div className="overflow-hidden rounded-xl border border-gray-700 group-hover:border-primary/50 transition-colors duration-300 bg-[#050816]">
                            <a
                                href={certificateImage}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View full Newton School certificate"
                            >
                                <img
                                    src={certificateImage}
                                    alt="Newton School Full Stack Web Development Certificate"
                                    loading="lazy"
                                    className="block w-full h-auto max-h-[450px] object-contain transition-transform duration-500 lg:group-hover:scale-105"
                                />
                            </a>
                        </div>

                        <p className="text-center text-xs text-gray-500 mt-3">
                            Click certificate to view full size
                        </p>

                    </div>

                </div>

            </div>
        </section>
    )
}

export default CertificationsSection
