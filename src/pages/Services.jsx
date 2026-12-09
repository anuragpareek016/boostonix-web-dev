import { motion } from "framer-motion";

const services = [
    {
        title: "Paid Advertising",
        icon: "/ads.png",
        desc: "Facebook, Instagram, Google Ads, YouTube, Retargeting & Funnel Strategy.",
    },
    {
        title: "Content Creation & UGC",
        icon: "/ugc.png",
        desc: "Hook-driven reels, personal storytelling, and user-generated content.",
    },
    {
        title: "Personal Branding",
        icon: "/branding.png",
        desc: "Boost your presence with strategy, content systems & funnels.",
    },
    {
        title: "Sales Funnel Development",
        icon: "/funnels.png",
        desc: "High-conversion landing pages, opt-ins, booking & email automation.",
    },
    {
        title: "AI Automation Systems",
        icon: "/automation.png",
        desc: "Lead nurturing bots, CRMs, and follow-up workflows to scale smarter.",
    },
    {
        title: "Social Media Growth",
        icon: "/growth.png",
        desc: "Theme pages, SEO hashtags, viral content & cross-platform push.",
    },
    {
        title: "Web Design for Brands",
        icon: "/web_design.png",
        desc: "Sleek, fast websites: e-com, portfolio, real estate & booking funnels.",
    },
    {
        title: "Audit & Consulting",
        icon: "/audit.png",
        desc: "1-on-1 strategy, ad audits, funnel feedback, and growth blueprints.",
    },
];

export default function Services() {
    return (
        <main className="w-full min-h-screen bg-[#0d0d0d]/5 py-32 px-4 text-white relative">
            <div className="max-w-7xl mx-auto text-center mb-16">
                <h1 className="glow-text glow-cursor text-4xl md:text-6xl font-bold text-primary drop-shadow-lg mb-4">
                    What We Do at BOOSTONIX
                </h1>
                <p className="glow-white text-white/70 text-lg md:text-xl max-w-3xl mx-auto">
                    We blend creativity, code, and performance marketing to help businesses scale like never before.
                </p>
            </div>

            {/* Services Grid */}
            <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                {services.map((srv, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ scale: 1.06, rotate: 0.5 }}
                        transition={{ type: "spring", stiffness: 260, damping: 16 }}
                        className="bg-black/30 border border-primary/10 rounded-2xl p-8 text-center shadow-[0_0_20px_#00FF8870] hover:shadow-[0_0_32px_#00FF88] backdrop-blur-md transition duration-300 group"
                    >
                        <img
                            src={srv.icon}
                            alt={srv.title}
                            className="w-16 h-16 mx-auto mb-6 drop-shadow-[0_0_12px_#00FF88] animate-pulse"
                        />
                        <h3 className="text-2xl font-bold text-primary mb-3">{srv.title}</h3>
                        <p className="text-white/80 text-base leading-relaxed">{srv.desc}</p>
                    </motion.div>
                ))}
            </section>
        </main>
    );
}