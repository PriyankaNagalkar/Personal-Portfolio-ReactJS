
import { Phone } from "lucide-react"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"

function Contact() {
    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-[#080d1a] text-white py-12 sm:py-16 md:py-20 lg:py-24 px-5 sm:px-8 md:px-10 scroll-mt-24"
        >
            {/* Background Glow */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-64 h-64 sm:w-80 sm:h-80 bg-cyan-500/10 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none" />

            <div className="relative max-w-5xl mx-auto text-center">

                {/* Section Label */}
                <p
                    data-aos="fade-up"
                    className="text-cyan-400 uppercase tracking-[4px] sm:tracking-[5px] text-xs sm:text-sm font-semibold mb-4 sm:mb-5"
                >
                    Get In Touch
                </p>

                {/* Main Heading */}
                <h2
                    data-aos="fade-up"
                    data-aos-delay="100"
                    className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
                >
                    Have a project
                    <br />
                    in{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                        mind?
                    </span>
                </h2>

                {/* Description */}
                <p
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-5 sm:mt-7 leading-7 sm:leading-8"
                >
                    I'm always excited to explore new opportunities,
                    collaborate on interesting projects, and create
                    meaningful digital experiences.
                    Let's connect and build something amazing together.
                </p>

                {/* Availability */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="300"
                    className="flex items-center justify-center gap-2 mt-7 sm:mt-8"
                >
                    <span className="relative flex h-3 w-3 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                    </span>

                    <span className="text-gray-300 text-xs sm:text-sm">
                        Open to exciting opportunities
                    </span>
                </div>

                {/* Phone Number */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="400"
                    className="mt-7 sm:mt-8"
                >
                    <a
                        href="tel:+919881577384"
                        className="inline-flex items-center justify-center gap-3 px-5 sm:px-6 py-3.5 text-cyan-400 hover:bg-cyan-400 hover:text-[#080d1a] transition-all duration-300"
                    >
                        <Phone size={19} />
                        <span className="text-sm sm:text-base font-semibold">
                            +91 98815 77384
                        </span>
                    </a>
                </div>

                {/* Connect With Me */}
                <div
                    className="mt-9 sm:mt-10"
                    data-aos="fade-up"
                    data-aos-delay="500"
                >
                    <p className="text-gray-400 text-sm mb-4">
                        Connect with me
                    </p>

                    <div className="flex justify-center items-center gap-4 sm:gap-5">

                        <a
                            href="https://github.com/PriyankaNagalkar"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="w-11 h-11 rounded-full flex items-center justify-center text-gray-300 bg-[#111a3e] border border-gray-700 hover:text-cyan-400 hover:border-cyan-400 transition-all duration-300"
                        >
                            <FaGithub size={21} />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/priyanka-nagalkar7887/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="w-11 h-11 rounded-full flex items-center justify-center text-gray-300 bg-[#111a3e] border border-gray-700 hover:text-cyan-400 hover:border-cyan-400 transition-all duration-300"
                        >
                            <FaLinkedin size={21} />
                        </a>

                        <a
                            href="mailto:nagalkarpriyanka08@gmail.com"
                            aria-label="Email"
                            target="_blank"
                            className="w-11 h-11 rounded-full flex items-center justify-center text-gray-300 bg-[#111a3e] border border-gray-700 hover:text-cyan-400 hover:border-cyan-400 transition-all duration-300"
                        >
                            <FaEnvelope size={20} />
                        </a>

                    </div>
                </div>

                {/* Bottom Divider */}
                <div className="border-t border-gray-800 mt-12 sm:mt-16 md:mt-18 pt-6 sm:pt-7">
                    <p className="text-gray-500 text-xs sm:text-sm">
                        © {new Date().getFullYear()} Priyanka. All rights reserved.
                    </p>
                </div>

            </div>
        </section>
    )
}

export default Contact
