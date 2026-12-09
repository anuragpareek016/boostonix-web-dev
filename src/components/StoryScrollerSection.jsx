import { motion } from "framer-motion";

const storySteps = [
    {
        title: "A Spark is Born",
        desc: "BOOSTONIX began with a single idea: fuse human creativity with advanced tech for real business magic.",
        image: "/story/scene1.png",
    },
    {
        title: "Building Brands, Bit by Bit",
        desc: "From local startups to national icons, we’ve architected digital stories, campaigns, and brands that convert.",
        image: "/story/scene2.png",
    },
    {
        title: "The BOOSTONIX Way",
        desc: "Data meets design, pixels meet performance. Our method blends intuition and analytics for unstoppable growth.",
        image: "/story/scene3.png",
    },
    {
        title: "What’s Next? You.",
        desc: "Ready to join the BOOSTONIX journey? Scroll down, meet the team, see our work—your story is next.",
        image: "/story/scene4.png",
    },
];

export default function StoryScrollerSection() {
    return (
        <section className="relative w-full flex flex-col items-center pt-14 pb-20 px-2">
            <div className="relative w-full max-w-5xl mx-auto">
                {/* Vertical timeline: always centered */}
                <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 z-0 bg-gradient-to-b from-transparent via-[#00FF88aa] to-transparent" />

                <div className="flex flex-col gap-32 md:gap-44 w-full relative z-10">
                    {storySteps.map((step, idx) => {
                        const isEven = idx % 2 === 0;
                        return (
                            <div
                                key={idx}
                                className="relative w-full min-h-[380px] md:min-h-[440px] flex items-center"
                            >
                                {/* Left Side */}
                                <div className={`flex-1 flex ${!isEven ? 'justify-center' : ''}`}>
                                    {!isEven && (
                                        <div className="max-w-md w-full flex flex-col items-center md:mr-12">
                                            <motion.img
                                                src={step.image}
                                                alt={step.title}
                                                className="w-36 h-36 md:w-96 md:h-96 object-contain rounded-2xl mb-8 mx-auto"
                                                whileHover={{
                                                    scale: 1.08,
                                                    filter: "drop-shadow(0 0 28px #00FF88cc)",
                                                }}
                                                transition={{
                                                    duration: 0.5,
                                                    ease: "easeInOut",
                                                }}
                                            />
                                            <motion.h3 className="text-1.5xl md:text-4xl font-black text-primary mb-2 glow-text text-center">
                                                {step.title}
                                            </motion.h3>
                                            <motion.p
                                                className="glow-white text-sm md:text-xl text-white/90 max-w-2xl px-4 py-2 relative rounded-xl text-center"
                                                style={{
                                                    fontFamily: '"Fira Code", monospace',
                                                    textShadow: "0 2px 14px #00FF8890",
                                                    background:
                                                        "linear-gradient(90deg,rgba(0,255,136,0.10) 10%,rgba(0,0,0,0.04) 90%)",
                                                    borderRadius: "1.1rem",
                                                    letterSpacing: "0.02em",
                                                    lineHeight: "1.7",
                                                }}
                                            >
                                                {step.desc}
                                            </motion.p>
                                        </div>
                                    )}
                                </div>

                                {/* Center timeline column */}
                                <div className="relative z-20 w-0 md:w-[120px] flex flex-col items-center justify-center">
                                    {/* Horizontal connector */}
                                    <div
                                        className={`hidden md:block absolute top-1/2 ${isEven ? "left-1/2" : "right-1/2"}`}
                                        style={{
                                            width: "60px",
                                            height: "4px",
                                            background: isEven
                                                ? "linear-gradient(90deg, #00FF88cc 60%, transparent 100%)"
                                                : "linear-gradient(270deg, #00FF88cc 60%, transparent 100%)",
                                            borderRadius: "3px",
                                            boxShadow: "0 0 14px #00FF8890",
                                            transform: "translateY(-50%)",
                                        }}
                                    />
                                    {/* Dot (always in the center of timeline) */}
                                    <span
                                        className="glow-dot"
                                        style={{
                                            width: window.innerWidth < 640 ? 8 : 28,
                                            height: window.innerWidth < 640 ? 8 : 28,
                                            borderRadius: "50%",
                                            background: "#18181B",
                                            border: "8px solid #20fc99",
                                            boxShadow: "0 0 32px #20fc99cc, 0 0 6px #20fc99",
                                            position: "absolute",
                                            left: "50%",
                                            top: "50%",
                                            transform: "translate(-50%, -50%)",
                                            zIndex: 30,
                                        }}
                                    />
                                </div>

                                {/* Right Side */}
                                <div className={`flex-1 flex ${isEven ? 'justify-center' : ''}`}>
                                    {isEven && (
                                        <div className="max-w-md w-full flex flex-col items-center md:ml-12">
                                            <motion.img
                                                src={step.image}
                                                alt={step.title}
                                                className="w-36 h-36 md:w-96 md:h-96 object-contain rounded-2xl mb-8 mx-auto"
                                                whileHover={{
                                                    scale: 1.08,
                                                    filter: "drop-shadow(0 0 28px #00FF88cc)",
                                                }}
                                                transition={{
                                                    duration: 0.5,
                                                    ease: "easeInOut",
                                                }}
                                            />
                                            <motion.h3 className="text-1.5xl md:text-4xl font-black text-primary mb-2 glow-text text-center">
                                                {step.title}
                                            </motion.h3>
                                            <motion.p
                                                className="glow-white text-sm md:text-xl text-white/90 max-w-2xl px-4 py-2 relative rounded-xl text-center"
                                                style={{
                                                    fontFamily: '"Fira Code", monospace',
                                                    textShadow: "0 2px 14px #00FF8890",
                                                    background:
                                                        "linear-gradient(270deg,rgba(0,255,136,0.10) 10%,rgba(0,0,0,0.04) 90%)",
                                                    borderRadius: "1.1rem",
                                                    letterSpacing: "0.02em",
                                                    lineHeight: "1.7",
                                                }}
                                            >
                                                {step.desc}
                                            </motion.p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}