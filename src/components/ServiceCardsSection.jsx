import { motion } from "framer-motion";

const services = [
    {
        title: "Social Media Marketing",
        icon: "/icons/services/social-media.png",
        desc: "Grow your presence and connect with your audience across all platforms.",
    },
    {
        title: "Google Ads & PPC",
        icon: "/icons/services/google-ads.png",
        desc: "Drive instant traffic and ROI with precision-managed ad campaigns.",
    },
    {
        title: "Branding & Design",
        icon: "/icons/services/branding.png",
        desc: "Craft a unique identity with bold visuals, logos, and creative strategy.",
    },
    {
        title: "SEO Optimization",
        icon: "/icons/services/seo.png",
        desc: "Boost your rankings and organic reach with data-driven SEO.",
    },
    {
        title: "Web/App Development",
        icon: "/icons/services/web-dev.png",
        desc: "Build fast, modern, and responsive websites or apps for your business.",
    },
    {
        title: "Analytics & Strategy",
        icon: "/icons/services/analytics.png",
        desc: "Unlock insights and measure success with deep analytics and planning.",
    },
];

export default function ServiceCardsSection() {
    return (
        <section
            id="services"
            className="pt-0 pb-20 py-24 px-2 md:px-10 bg-dark/10 w-full flex flex-col items-center relative z-10"
        >
            <h2 className="glow-cursor text-4xl sm:text-4xl md:text-5xl font-bold text-primary text-center glow-text tracking-tight drop-shadow-[0_0_14px_#00FF88cc]">
                Our Services
            </h2>
            <span className="mb-10 block mt-3 h-1 w-28 bg-gradient-to-r from-primary via-primary/30 to-primary rounded-full animate-pulse" />
            <div className="glow-white grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10 px-4 sm:px-6 md:px-10 w-full max-w-6xl">
                {services.map((srv, idx) => (
                    <motion.div
                        key={idx}
                        className="group bg-black/20 rounded-2xl border border-primary/20 shadow-2xl px-7 py-9 flex flex-col items-center text-center transition-all duration-300"
                        whileHover={{
                            rotateY: 10,
                            rotateX: -10,
                            scale: 1.06,
                            boxShadow: "0 8px 40px #00FF8890",
                        }}
                        whileTap={{
                            scale: 0.97,
                            boxShadow: "0 2px 12px #00FF8850",
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 16,
                        }}
                        style={{
                            perspective: 800,
                            cursor: "pointer",
                        }}
                    >
                        <div className="mb-5 drop-shadow-[0_0_18px_#00FF88cc] group-hover:scale-125 transition-transform duration-300">
                            <img
                                src={srv.icon}
                                alt={srv.title}
                                className="w-16 h-16 object-contain mx-auto"
                                loading="lazy"
                            />
                        </div>
                        <h3 className="text-2xl font-bold text-primary mb-3">{srv.title}</h3>
                        <p className="text-white/80 text-base">{srv.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}