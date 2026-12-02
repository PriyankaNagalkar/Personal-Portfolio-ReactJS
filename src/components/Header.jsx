
import { useEffect, useState } from "react"
import { X, Menu } from "lucide-react"

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const menuItems = [
        { name: "About Me", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Experience", href: "#experience" },
        { name: "Projects", href: "#projects" },
        { name: "Education", href: "#education" },
        { name: "Certificates", href: "#certificates" }
    ]

    const scrollToSection = (href) => {
        setIsMenuOpen(false)

        document.querySelector(href)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        })
    }

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : ""

        return () => {
            document.body.style.overflow = ""
        }
    }, [isMenuOpen])

    return (
        <header className="sticky top-0 left-0 w-full z-50 px-5 sm:px-6 py-4 bg-[#111827]/90 backdrop-blur-md border-b border-white/5">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

                {/* Logo */}
                <a href="#home" className="text-2xl font-bold text-white">
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-300 via-cyan-200 to-white">Priyanka Nagalkar</span>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => scrollToSection(item.href)}
                            className="text-gray-300 hover:text-cyan-400 transition-colors text-sm xl:text-base"
                        >
                            {item.name}
                        </button>
                    ))}
                    <button
                        onClick={() => scrollToSection("#contact")}
                        className="bg-cyan-500 hover:bg-cyan-400 text-[#080d1a] px-5 py-2.5 rounded-lg text-sm xl:text-base font-semibold transition-all duration-300"
                    >
                        Contact Me
                    </button>
                </nav>

                {/* Mobile and Tablet Menu Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="lg:hidden text-white"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
                </button>


                {/* Mobile and Tablet Menu */}
                {isMenuOpen && (
                    <>
                        {/* Overlay */}
                        <div
                            className="fixed inset-0 top-[72px] z-[55] bg-black/60 backdrop-blur-sm lg:hidden"
                            onClick={() => setIsMenuOpen(false)}
                        />

                        {/* Sidebar */}
                        <div className="fixed top-0 right-0 h-dvh w-[min(320px,85vw)] bg-[#111827] z-[60] p-8 flex flex-col gap-7 lg:hidden shadow-2xl overflow-y-auto overscroll-contain">

                            {/* Close Button */}
                            <div className="flex justify-end">
                                <button
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-white"
                                    aria-label="Close menu"
                                >
                                    <X size={28} />
                                </button>
                            </div>

                            {/* Navigation Links */}
                            {menuItems.map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => scrollToSection(item.href)}
                                    className="text-left text-gray-300 hover:text-cyan-400 text-lg transition-colors"
                                >
                                    {item.name}
                                </button>
                            ))}

                            {/* Contact Button */}
                            <button
                                onClick={() => scrollToSection("#contact")}
                                className="w-full bg-cyan-500 hover:bg-cyan-400 text-[#080d1a] py-3.5 rounded-xl text-base font-bold transition-all duration-300"
                            >
                                Contact Me
                            </button>
                        </div>
                    </>
                )}


            </div>
        </header>
    )
}

export default Header
