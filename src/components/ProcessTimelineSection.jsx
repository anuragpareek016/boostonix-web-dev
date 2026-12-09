import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Replace with your actual SVG/PNG icon paths!
const steps = [
    {
        icon: <img src="/icons/discovery.png" alt="Discovery & Strategy" className="w-14 h-14 mb-1" />,
        title: "Discovery & Strategy",
        desc: "We listen, ask questions, and map a smart strategy for your goals.",
    },
    {
        icon: <img src="/icons/creative.png" alt="Creative Build" className="w-14 h-14 mb-1" />,
        title: "Creative Build",
        desc: "Our team designs, develops, and polishes every pixel and feature.",
    },
    {
        icon: <img src="/icons/promote.png" alt="Launch & Promote" className="w-14 h-14 mb-1" />,
        title: "Launch & Promote",
        desc: "Campaigns go live! We amplify your reach across the right channels.",
    },
    {
        icon: <img src="/icons/optimize.png" alt="Measure & Optimize" className="w-14 h-14 mb-1" />,
        title: "Measure & Optimize",
        desc: "We watch analytics, tweak what matters, and drive growth.",
    },
    {
        icon: <img src="/icons/scale.png" alt="Scale Together" className="w-14 h-14 mb-1" />,
        title: "Scale Together",
        desc: "As you grow, we stay by your side—innovating, supporting, leveling you up.",
    },
];

export default function ProcessTimelineSection() {
    // To adjust spacing for mobile, desktop dynamically
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <section className="w-full py-16 flex flex-col items-center relative overflow-x-clip bg-[#18181B]">
            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold text-primary text-center tracking-tight drop-shadow-[0_0_20px_#00FF88cc] glow-text">
                Our Proven Process
            </h2>
            <span className="block mt-3 h-1 w-28 bg-gradient-to-r mb-4 from-primary via-primary/30 to-primary rounded-full animate-pulse" />

            {/* Central timeline */}
            {/* Desktop (horizontal line) */}
            <div
                className="hidden md:block absolute left-1/2"
                style={{
                    top: "475px",
                    width: "69vw",
                    height: "2px",
                    transform: "translateX(-50%)",
                    background: "linear-gradient(90deg,rgba(32,252,153,0.13) 0%,rgba(32,252,153,0.7) 23%,rgba(32,252,153,0.88) 50%,rgba(32,252,153,0.4) 75%,rgba(32,252,153,0.13) 100%)",
                    boxShadow: "0 0 32px #20fc99a1",
                    zIndex: 0,
                }}
            />
            {/* Mobile (vertical line) */}
            <div
                className="md:hidden absolute left-1/2"
                style={{
                    top: "112px",
                    width: "2px",
                    height: "170vh",
                    transform: "translateX(-50%)",
                    background: "linear-gradient(180deg,rgba(32,252,153,0.0) 0%,rgba(32,252,153,0.84) 58%,rgba(32,252,153,0.13) 100%)",
                    boxShadow: "0 0 18px #20fc9970",
                    zIndex: 0,
                }}
            />

            {/* Steps/cards */}
            <div
                className={`relative z-10 w-full max-w-6xl flex ${isMobile ? "flex-col items-center" : "flex-row justify-between items-end"}`}
            >
                {steps.map((step, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ y: isMobile ? 40 : 56, opacity: 0, scale: 0.93 }}
                        whileInView={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.12, duration: 0.67, type: "spring", bounce: 0.19 }}
                        viewport={{ once: true, amount: 0.35 }}
                        className={`group flex flex-col items-center text-center md:w-1/5 min-w-[170px] md:pb-0 pb-7`}
                        style={{
                            marginBottom: isMobile ? "64px" : 0,
                        }}
                    >
                        {/* Card */}
                        <div className="relative rounded-xl backdrop-blur-sm shadow-xl px-6 py-8 flex flex-col items-center z-10 group-hover:scale-105 transition-transform duration-300 min-h-[206px] bg-[#18181B] bg-opacity-70">
                            <div className="mb-2">{step.icon}</div>
                            <h3 className="text-[1.13rem] md:text-xl font-bold text-primary mt-1 mb-2">{step.title}</h3>
                            <p className="text-white/80 text-[0.95rem] md:text-base leading-relaxed">{step.desc}</p>
                        </div>
                        {/* Dot */}
                        <motion.span
                            className="mt-8 z-20 glow-dot"
                            style={{
                                width: 23,
                                height: 24,
                                background: "#18181B",
                                borderRadius: "80%",
                                border: "10px solid #20fc99",
                                boxShadow: "0 0 36px #20fc99, 0 0 60px #20fc9972",
                            }}
                            animate={{
                                scale: [1, 1.15, 1],
                                boxShadow: [
                                    "0 0 0px #20fc99",
                                    "0 0 22px #20fc99,0 0 62px #20fc99cc",
                                    "0 0 0px #20fc99"
                                ]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 2.25,
                                ease: "easeInOut"
                            }}
                        />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}