import { Bolt, Gem, Rocket, Headphones } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        icon: <img src="/icons/innovation.png" alt="Innovation" className="w-20 h-20" />,
        title: "Speed & Innovation",
        desc: "Launch campaigns and products blazingly fast with modern, creative solutions.",
    },
    {
        icon: <img src="/icons/performance.png" alt="Performance" className="w-20 h-20" />,
        title: "Performance-Driven",
        desc: "Everything we do is tracked, measured, and designed to boost real business results.",
    },
    {
        icon: <img src="/icons/brand.png" alt="Brand" className="w-20 h-20" />,
        title: "Brand Craftsmanship",
        desc: "Your brand deserves standout design—our work is always polished and memorable.",
    },
    {
        icon: <img src="/icons/support.png" alt="Support" className="w-20 h-20" />,
        title: "Personalized Support",
        desc: "Get agency expertise, startup hustle, and human support—always.",
    },
];

export default function AboutQuickSection() {
    return (
        <section className="w-full py-16 px-4 flex flex-col items-center">
            {/* Heading + accent line */}
            <div className="mb-4 flex flex-col items-center">
                <h2 className="text-3xl md:text-4xl font-bold text-primary text-center glow-text tracking-tight drop-shadow-[0_0_14px_#00FF88cc]">
                    Why Choose BOOSTONIX?
                </h2>
                <span className="block mt-3 h-1 w-28 bg-gradient-to-r from-primary via-primary/30 to-primary rounded-full animate-pulse" />
            </div>
            {/* Subheading */}
            <p className="max-w-2xl text-center text-white/80 mb-10 text-lg font-fira">
                We’re not just another agency—we’re your <span className="text-primary font-bold">growth co-pilots</span>.
                <br className="hidden sm:block" />
                Our secret? <span className="text-primary font-bold">Tech, creativity, and data</span> blended for unstoppable results.
            </p>
            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7 w-full max-w-5xl">
                {features.map((f, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 48, scale: 0.93 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.58, delay: i * 0.09, type: "spring", bounce: 0.19 }}
                        viewport={{ once: true, amount: 0.5 }}
                        className="
                            group
                            relative
                            border border-primary/20
                            rounded-2xl
                            px-7 py-8
                            flex flex-col items-center text-center
                            shadow-xl
                            backdrop-blur-xl
                            hover:shadow-neon
                            hover:scale-[1.04]
                            transition-all
                            duration-300
                            cursor-pointer
                            overflow-hidden
                        "
                        style={{
                            boxShadow: "0 4px 34px #00ff8877, 0 1.5px 12px #23283244",
                        }}
                    >
                        {/* Neon animated border on hover */}
                        <span
                            className="absolute inset-0 pointer-events-none rounded-2xl border-2 border-primary opacity-0 group-hover:opacity-60 group-hover:blur-[2px] group-hover:shadow-[0_0_30px_#00FF88cc] transition-all duration-300"
                        />
                        {/* Animated Icon */}
                        <motion.div
                            whileHover={{ scale: 1.14, rotate: [0, -8, 6, 0] }}
                            transition={{ type: "spring", stiffness: 240, damping: 16 }}
                            className="relative z-10 drop-shadow-[0_0_10px_#00FF88aa]"
                        >
                            {f.icon}
                        </motion.div>
                        <h3 className="text-xl font-semibold text-primary mt-5 mb-2 drop-shadow-[0_0_8px_#00FF8890] font-poppins">
                            {f.title}
                        </h3>
                        <p className="text-white/70 text-base font-fira">
                            {f.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}