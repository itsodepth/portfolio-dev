import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navItems = ["Experience", "Projects", "Skills", "Certificate", "CV"];

export default function Navbar({ setActiveSection }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const handleSelect = (index) => {
        setActiveSection(index + 1);
        setMenuOpen(false);
    };

    return (
        <div className="absolute top-0 left-0 w-full flex flex-col items-center pt-5 px-4 md:pt-9 md:px-6 z-50 pointer-events-none">
            <nav className="pointer-events-auto flex-nowrap flex items-center justify-between border border-white/15 rounded-full px-5 py-2.5 md:px-10 md:py-3.5 w-full max-w-5xl bg-white/2 backdrop-blur-md shadow-lg">
                <span
                    className="text-white font-semibold text-lg md:text-2xl tracking-wide cursor-pointer"
                    onClick={() => {
                        setActiveSection(0);
                        setMenuOpen(false);
                    }}
                >
                    depth.
                </span>

                {/* Desktop & Tablet Menu */}
                <div className="hidden sm:flex gap-4 md:gap-7 items-center">
                    {navItems.map((item, index) => (
                        <button
                            key={item}
                            onClick={() => handleSelect(index)}
                            className="text-white/80 text-xs md:text-sm hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 outline-none whitespace-nowrap"
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label="Toggle menu"
                    className="sm:hidden text-white/80 hover:text-white p-1 bg-transparent border-none outline-none cursor-pointer transition-colors"
                >
                    {menuOpen ? <FaTimes className="text-base" /> : <FaBars className="text-base" />}
                </button>
            </nav>

            {/* Mobile Dropdown */}
            <div
                className={`sm:hidden mt-2.5 w-full max-w-5xl border border-white/15 rounded-2xl p-3 bg-[#0a0818]/90 backdrop-blur-md shadow-xl flex flex-col gap-1 origin-top transition-all duration-300 ease-out ${
                    menuOpen
                        ? "pointer-events-auto opacity-100 translate-y-0 scale-100"
                        : "pointer-events-none opacity-0 -translate-y-2 scale-95"
                }`}
            >
                {navItems.map((item, index) => (
                    <button
                        key={item}
                        onClick={() => handleSelect(index)}
                        tabIndex={menuOpen ? 0 : -1}
                        className="w-full text-left text-white/80 hover:text-white hover:bg-white/10 text-sm py-2.5 px-4 rounded-xl transition-colors cursor-pointer bg-transparent border-none outline-none"
                    >
                        {item}
                    </button>
                ))}
            </div>
        </div>
    );
}
