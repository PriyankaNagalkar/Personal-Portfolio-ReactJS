
import { ArrowUpRight, Code2, MonitorSmartphone } from "lucide-react"

function Projects() {

    const projects = [
        {
            id: 1,
            title: "GlowStore - Beauty E-commerce Web App",
            category: "Responsive Web Application",
            description:
                "Developed a responsive beauty e-commerce application featuring product browsing, search, filtering, wishlist, cart management, coupon application, checkout validation, and order history. Integrated product data from multiple REST APIs and implemented persistent state management using React Context API and localStorage.",
            technologies: [
                "React.js",
                "Bootstrap",
                "CSS",
                "Context API",
                "REST APIs",
                "Vite"
            ],
            github: "https://github.com/PriyankaNagalkar/E-commerse-Dashboard-ReactJS",
            live: "https://priyankanagalkar.github.io/E-commerse-Dashboard-ReactJS/"
        },
        {
            id: 2,
            title: "Personal Portfolio",
            category: "Responsive Web Application",
            description:
                "Designed and developed a responsive personal portfolio to showcase my professional experience, technical skills, and projects. Implemented reusable React components, smooth navigation, scroll animations, and a modern user interface using Tailwind CSS.",
            technologies: [
                "React.js",
                "Tailwind CSS",
                "JavaScript",
                "Vite",
                "AOS",
                "Lucide React"
            ],
            github: "https://github.com/PriyankaNagalkar/Personal-Portfolio-ReactJS",
            live: "https://priyankanagalkar.github.io/Personal-Portfolio-ReactJS/"
        }
    ]

    return (
        <section
            id="projects"
            className="text-white py-12 sm:py-16 md:py-20 relative overflow-hidden scroll-mt-24"
        >

            <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-16 relative z-10">

                {/* Section Heading */}
                <div
                    className="mb-8 sm:mb-10 lg:mb-14 text-center"
                    data-aos="fade-up"
                >

                    <p className="text-primary text-xs sm:text-sm uppercase tracking-widest mb-3 font-semibold">
                        My Work
                    </p>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
                        Featured <span className="text-primary">Projects.</span>
                    </h2>

                    <p className="text-gray-400 text-sm sm:text-base mt-4 max-w-2xl mx-auto leading-relaxed">
                        Here are some of my projects showcasing my
                        frontend development skills and technical expertise.
                    </p>

                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

                    {projects.map((project) => (

                        <div
                            key={project.id}
                            data-aos="zoom-in-up"
                            className="group relative flex flex-col bg-[#111a3e] border border-[#1f1641] rounded-2xl p-5 sm:p-6 lg:p-7 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 lg:hover:-translate-y-2 hover:shadow-[0_0_20px_-5px_rgba(6,162,194,0.2)]"
                        >

                            {/* Project Icon and Category */}
                            <div className="flex items-start justify-between gap-3 mb-5 sm:mb-6">

                                <div className="shrink-0 p-2.5 sm:p-3 rounded-xl bg-[#080f25] border border-gray-800 group-hover:border-primary transition-colors">
                                    <Code2 size={24} className="text-primary" />
                                </div>

                                <span className="text-[10px] sm:text-xs text-primary uppercase tracking-widest text-right leading-relaxed">
                                    {project.category}
                                </span>

                            </div>

                            {/* Project Details */}
                            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 leading-snug group-hover:text-primary transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 text-sm leading-relaxed mb-5 sm:mb-6">
                                {project.description}
                            </p>

                            {/* Technologies */}
                            <div className="flex flex-wrap gap-2 mb-6 sm:mb-7">
                                {project.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs px-2.5 sm:px-3 py-1.5 rounded-full bg-[#080f25] text-cyan-300 border border-cyan-900/50"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Responsive Design Label */}
                            <div className="flex items-center gap-2 text-xs text-gray-400 mb-5">
                                <MonitorSmartphone
                                    size={17}
                                    className="text-primary shrink-0"
                                />
                                <span>Desktop • Tablet • Mobile Responsive</span>
                            </div>

                            {/* Project Links */}
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-5 border-t border-gray-700 mt-auto">

                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-primary transition-colors min-h-10"
                                >
                                    <Code2 size={17} />
                                    GitHub
                                </a>

                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm text-primary hover:text-white transition-colors min-h-10"
                                >
                                    Live Demo
                                    <ArrowUpRight size={17} />
                                </a>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    )
}

export default Projects
