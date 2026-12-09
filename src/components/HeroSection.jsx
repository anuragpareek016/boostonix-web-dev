import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom"; // Import Link

export default function HeroSection() {
    const [arrowVisible, setArrowVisible] = useState(true);
    const [arrowOpacity, setArrowOpacity] = useState(1);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setArrowOpacity(0);
                setTimeout(() => setArrowVisible(false), 400); // 400ms matches exit duration
            } else if (arrowVisible) {
                setArrowOpacity(1);
            }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [arrowVisible]);

    return (
        <section className="relative w-full min-h-screen flex flex-col justify-center items-center pt-20 pb-14 sm:pt-32 sm:pb-24 z-10">
            {/* Headline */}
            <motion.h1
                initial={{
                    y: 80,
                    opacity: 0,
                    scale: 0.85,
                    textShadow: "0px 0px 0px #00FF88",
                }}
                animate={{
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    textShadow: [
                        "0px 0px 0px #00FF88",
                        "0px 0px 32px #00FF88, 0px 0px 16px #00FF88",
                        "0px 0px 16px #00FF88",
                    ],
                }}
                transition={{
                    duration: 1.2,
                    ease: [0.18, 0.89, 0.32, 1.28],
                }}
                className="glow-text glow-cursor text-4xl sm:text-6xl md:text-8xl text-center font-black text-primary drop-shadow-xl max-w-[90%] leading-tight"
            >
                BOOSTONIX
            </motion.h1>

            {/* Subtitle */}
            <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 1.2 }}
                className="mt-8 text-2xl md:text-3xl text-white/90 text-center font-medium"
                style={{ fontFamily: "monospace" }}
            >
                <span className="glow-cursor text-lg sm:text-xl md:text-3xl text-white/90 text-center mt-6 font-medium px-4 neon-flicker">
                    Your Next-Gen Marketing Agency
                </span>
            </motion.p>

            {/* CTA Button (use Link for routing, or a for #section) */}
            <motion.div
                whileHover={{
                    scale: 1.09,
                    boxShadow: "0 0 24px #00FF88, 0 0 48px #00FF88bb",
                }}
                whileTap={{
                    scale: 0.94,
                    boxShadow: "0 0 6px #00FF88",
                }}
                transition={{ type: "spring", stiffness: 300 }}
                className="glow-cursor mt-8 sm:mt-14 px-5 sm:px-10 py-2.5 sm:py-4 bg-primary text-dark font-extrabold text-base sm:text-xl md:text-2xl rounded-full shadow-lg hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all duration-200 relative z-10"
            >
                <Link
                    to="/services"
                    style={{ color: "#333446", fontFamily: "Poppins, sans-serif", display: "block", width: "100%", height: "100%" }}
                >
                    Let’s Boost Your Brand
                </Link>
            </motion.div>

            {/* Fading Arrow */}
            <AnimatePresence>
                {arrowVisible && (
                    <motion.div
                        key="down-arrow"
                        className="glow-text absolute left-1/2 -translate-x-1/2 -ml-4 bottom-8 sm:bottom-16 md:bottom-24 flex items-center z-30"
                        style={{
                            opacity: arrowOpacity,
                            paddingBottom: "env(safe-area-inset-bottom, 0px)",
                            pointerEvents: "none"
                        }}
                        initial={{ opacity: 1, y: 10 }}
                        animate={{
                            opacity: arrowOpacity,
                            y: [0, 16, 0],
                        }}
                        exit={{ opacity: 0, y: 10, transition: { duration: 0.4 } }}
                        transition={{
                            duration: 1.2,
                            repeat: arrowVisible ? Infinity : 0,
                            repeatType: "loop",
                            ease: "easeInOut"
                        }}
                    >
                        <svg width="36" height="36" viewBox="0 0 36 36" className="glow-arrow">
                            <circle
                                cx="18"
                                cy="18"
                                r="16"
                                stroke="#00FF88"
                                strokeWidth="2"
                                fill="none"
                                opacity="0.22"
                            />
                            <path
                                d="M12 17 L18 24 L24 17"
                                fill="none"
                                stroke="#00FF88"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}