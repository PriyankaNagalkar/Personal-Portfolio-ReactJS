
import { Download } from "lucide-react"
import profile from "../assets/profile.png"

function HeroSection() {
    return (
        <section
            id="home"
            className="relative w-full min-h-[75vh] flex items-center overflow-hidden pt-16 pb-10"
            data-aos="zoom-in-up"
        >
            {/* Background glow */}
            <div className="absolute top-0 inset-x-0 h-64 flex items-start pointer-events-none">
                <div className="h-24 w-2/3 bg-linear-to-br from-[#0c7fac] blur-2xl opacity-40" />
                <div className="h-20 w-3/4 bg-linear-to-r from-[#289eff] opacity-40 blur-2xl" />
            </div>

            {/* Main container */}
            <div className="w-full px-5 sm:px-8 md:px-12 lg:px-12 max-w-7xl mx-auto relative">

                {/* Two column layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center relative py-8 sm:py-12 md:py-14 lg:py-16">

                    {/* LEFT SIDE - Content */}
                    <div className="order-1">
                        <div className="text-center lg:text-left">

                            <h1 className="text-white font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
                                Hi, I'm{" "}
                                <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-300 via-cyan-200 to-white">
                                    Priyanka
                                </span>
                                👋
                            </h1>

                            <h2 className="text-cyan-400 text-lg sm:text-xl md:text-2xl font-semibold mt-3">
                                Frontend Developer
                            </h2>

                            <p className="text-gray-400 text-xs sm:text-sm mt-2">
                                4.5+ Years of Experience | React.js | Vue.js | JavaScript
                            </p>
                        </div>

                        <p className="text-gray-300 pt-5 sm:pt-6 text-sm sm:text-base text-center lg:text-left max-w-xl mx-auto lg:mx-0 leading-7">
                            Frontend Developer with 4.5+ years of experience in HTML, CSS, JavaScript, React.js and Vue.js, specializing in responsive and high-performance web applications. Skilled in developing reusable components, optimizing UI performance, and translating design mockups into pixel-perfect user interfaces.
                        </p>

                        {/* Buttons */}
                        <div className="flex items-center gap-3 pt-7 flex-col sm:flex-row sm:w-max mx-auto lg:mx-0">

                            <a
                                href="#projects"
                                className="px-6 md:px-7 py-3 rounded-full relative group
                                w-full sm:w-max flex justify-center hover:shadow-lg
                                hover:shadow-cyan-500/30 transition-all duration-300"
                            >
                                <span className="absolute inset-0 rounded-3xl bg-primary border-2 border-transparent group-hover:scale-105 transition-all" />

                                <span className="relative flex items-center text-white">
                                    View My Work
                                </span>
                            </a>

                            <a
                                href={`${import.meta.env.BASE_URL}Priyanka-Nagalkar-Resume.pdf`}
                                download="Priyanka-Nagalkar-Resume.pdf"
                                className="border border-cyan-400 px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center items-center hover:scale-105 transition-all"
                            >
                                <Download size={18} className="text-primary" />
                                <span className="pl-2 text-primary">
                                    Download resume
                                </span>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT SIDE - Profile Image */}
                    <div className="order-2 flex justify-center lg:justify-end items-center relative">

                        {/* Background glow */}
                        <div className="absolute w-5/6 h-5/6 bg-linear-to-r from-[#0c64ac] to-primary opacity-25 blur-3xl rounded-full" />

                        {/* Image wrapper */}
                        <div className="relative z-10
                            w-[230px] h-[270px]
                            sm:w-[280px] sm:h-[320px]
                            md:w-[300px] md:h-[340px]
                            lg:w-[340px] lg:h-[370px]
                            border border-cyan-500 shadow-lg
                            rounded-[30%_70%_70%_30%/30%_30%_70%_70%]
                            overflow-hidden">

                            <img
                                src={profile}
                                alt="Priyanka Profile"
                                className="w-full h-full object-cover object-top"
                                loading="eager"
                            />

                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default HeroSection
