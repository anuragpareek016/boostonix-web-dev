import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function NavBar() {
    const { pathname } = useLocation();
    const [opacity, setOpacity] = useState(1);
    const [lastY, setLastY] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen);

    useEffect(() => {
        const handleScroll = () => {
            const currY = window.scrollY;
            if (currY < 80 || currY < lastY) {
                setOpacity(1);
            } else {
                setOpacity(0);
            }
            setLastY(currY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastY]);

    return (
        <>
            <nav
                className="fixed top-0 left-0 w-full z-50 bg-dark/1 bg-opacity-80 flex justify-between items-center px-8 py-4 transition-opacity duration-500 ease-in-out"
                style={{
                    opacity: opacity,
                    pointerEvents: opacity === 0 ? "none" : "auto",
                }}
            >
                {/* Logo */}
                <Link to="/" className="flex items-center gap-0 group select-none ml-[-18px] sm:ml-[-16px] md:ml-0">
                    <img
                        src="/logo.png"
                        alt="BOOSTONIX Logo"
                        className="glow-text glow-cursor w-12 h-12 md:w-14 md:h-14 object-contain drop-shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                        style={{ filter: "drop-shadow(0 0 12px #00FF88aa)" }}
                        draggable="false"
                    />
                    <span className="glow-white hidden md:inline text-2xl md:text-3xl font-black tracking-wide drop-shadow-lg align-middle -ml-3 mt-4"
                          style={{ color: "#11cc77" }}>
                        OOSTONIX
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="glow-cursor hidden md:flex gap-8">
                    <Link className={`glow-white glow-hover-white transition-all duration-200 ${pathname === "/" ? "text-primary" : "text-white"}`} to="/">Home</Link>
                    <Link className={`glow-white glow-hover-white transition-all duration-200 ${pathname === "/services" ? "text-primary" : "text-white"}`} to="/services">Services</Link>
                    <Link className={`glow-white glow-hover-white transition-all duration-200 ${pathname === "/about" ? "text-primary" : "text-white"}`} to="/about">About</Link>
                    <Link className={`glow-white glow-hover-white transition-all duration-200 ${pathname === "/blogs" ? "text-primary" : "text-white"}`} to="/blogs">Blogs</Link>
                    <Link className={`glow-white glow-hover-white transition-all duration-200 ${pathname === "/contact" ? "text-primary" : "text-white"}`} to="/contact">Contact</Link>
                </div>

                {/* Hamburger Icon */}
                <div className="md:hidden z-50">
                    <button onClick={toggleMenu} aria-label="Toggle menu">
                        {menuOpen ? <X size={28} color="#00FF88" /> : <Menu size={28} color="#00FF88" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ opacity: 0, y: -24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -24 }}
                        transition={{ duration: 0.35, ease: [0.25, 0.8, 0.25, 1] }}
                        className="fixed top-0 left-0 w-full h-screen z-40 flex flex-col justify-center items-center bg-black/60 backdrop-blur-xl"
                        style={{ background: "rgba(10,14,10,0.80)" }}
                    >
                        <nav className="flex flex-col gap-7 w-full items-center">
                            <Link
                                onClick={toggleMenu}
                                to="/"
                                className={`text-2xl font-extrabold transition-all duration-200 py-2 px-8 rounded-full 
                  glow-white glow-hover-white ${pathname === "/" ? "text-primary" : "text-white"} hover:bg-primary/10`}
                            >
                                Home
                            </Link>
                            <Link
                                onClick={toggleMenu}
                                to="/services"
                                className={`text-2xl font-extrabold transition-all duration-200 py-2 px-8 rounded-full 
                  glow-white glow-hover-white ${pathname === "/services" ? "text-primary" : "text-white"} hover:bg-primary/10`}
                            >
                                Services
                            </Link>
                            <Link
                                onClick={toggleMenu}
                                to="/about"
                                className={`text-2xl font-extrabold transition-all duration-200 py-2 px-8 rounded-full 
                  glow-white glow-hover-white ${pathname === "/about" ? "text-primary" : "text-white"} hover:bg-primary/10`}
                            >
                                About
                            </Link>
                            <Link
                                onClick={toggleMenu}
                                to="/blogs"
                                className={`text-2xl font-extrabold transition-all duration-200 py-2 px-8 rounded-full 
                  glow-white glow-hover-white ${pathname === "/blogs" ? "text-primary" : "text-white"} hover:bg-primary/10`}
                            >
                                Blogs
                            </Link>
                            <Link
                                onClick={toggleMenu}
                                to="/contact"
                                className={`text-2xl font-extrabold transition-all duration-200 py-2 px-8 rounded-full 
                  glow-white glow-hover-white ${pathname === "/contact" ? "text-primary" : "text-white"} hover:bg-primary/10`}
                            >
                                Contact
                            </Link>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

export default NavBar;