import { motion } from "framer-motion";
import { Link } from "react-router-dom";


export default function About() {
    return (
        <main className="w-full min-h-screen bg-[#0d0d0d]/5 text-white font-poppins pt-28 px-6 md:px-12 pb-20">
            {/* Hero */}
            <section className="text-center max-w-4xl mx-auto mb-20">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="glow-text glow-cursor text-4xl md:text-6xl font-extrabold text-primary mb-4"
                >
                    Crafting Brands That Connect & Convert
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                    className="text-white/80 text-lg md:text-xl glow-white"
                >
                    Learn our story, our mission, and how we drive next-gen marketing experiences.
                </motion.p>
            </section>

            {/* Who We Are */}
            <section className="max-w-5xl mx-auto mb-20 space-y-6">
                <h2 className="glow-text glow-cursor text-3xl font-bold text-primary text-center md:text-left">Who We Are?</h2>
                <p className="text-white/80 text-lg leading-relaxed glow-white text-center md:text-left">
                    BOOSTONIX is not just another digital marketing agency. Based in Guwahati, India — we are a power team of creatives, strategists, analysts, and developers led by
                    entrepreneur <span className="glow-cursor text-primary font-semibold glow-white">Yash Pareek</span>.
                </p>
                <p className="text-white/80 text-lg leading-relaxed glow-white text-center md:text-left">
                    From social media and ads to branding and full-stack development, we bring together data, design, and human psychology to create results that matter.
                </p>
            </section>

            {/* Founder Card */}
            <section className="glow-cursor max-w-4xl mx-auto mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="relative bg-gradient-to-br from-black/40 via-black/20 to-black/10 border border-primary/30 rounded-3xl p-8 md:p-12 shadow-[0_0_40px_#00FF8899] backdrop-blur-xl overflow-hidden"
                >
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 blur-2xl rounded-full z-0"></div>
                    <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                        <motion.div
                            className="relative w-32 h-32 rounded-full overflow-hidden shadow-2xl"
                            animate={{ y: [0, -10, 0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        >
                            {/* Gradient glow ring */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00FF88] via-transparent to-[#00FF88]/60 blur-md opacity-60 z-0"></div>

                            {/* Vignette mask */}
                            <div className="absolute inset-0 z-10 bg-gradient-radial from-black/20 via-transparent to-black/40 rounded-full pointer-events-none"></div>

                            {/* Image */}
                            <img
                                src="/yash-pareek.jpg"
                                alt="Yash Pareek"
                                className="w-full h-full object-cover rounded-full relative z-20"
                            />
                        </motion.div>
                        <div className="text-center md:text-left">
                            <h3 className="glow-text text-2xl md:text-3xl font-bold text-primary glow-white mb-1">Yash Pareek</h3>
                            <p className="text-white/70 mb-3 glow-white text-sm md:text-base">Founder & Entrepreneur</p>
                            <p className="text-white/80 italic glow-white text-base md:text-lg">
                                "Marketing is not about selling, it's about connecting with people."
                            </p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Why Us */}
            <section className="max-w-5xl mx-auto mb-20">
                <h2 className="glow-text glow-cursor text-3xl font-bold text-primary mb-10 text-center">
                    What Makes Us Different?
                </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 glow-white">
                    {[
                        {
                            title: "Insight-Driven",
                            icon: "/insight.png",
                            desc: "Every decision is backed by analytics, insights & market data.",
                        },
                        {
                            title: "Creative Brilliance",
                            icon: "/creative.png",
                            desc: "Designs that don’t just look good — they perform.",
                        },
                        {
                            title: "Rapid Execution",
                            icon: "/rapid.png",
                            desc: "From idea to deployment — we move at startup speed.",
                        },
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ scale: 1.06, rotate: 0.5 }}
                            transition={{ type: "spring", stiffness: 250, damping: 18 }}
                            className=" border-primary/20 rounded-xl p-6 text-center backdrop-blur-xl shadow-[0_0_20px_#00FF8870] hover:shadow-[0_0_32px_#00FF88] transition duration-300 group"
                        >
                            <img
                                src={item.icon}
                                alt={item.title}
                                className="w-16 h-16 mx-auto mb-4 object-contain drop-shadow-[0_0_10px_#00FF88]"
                            />
                            <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                            <p className="text-white/70 text-base">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Mission / Vision with PNG icons */}
            <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 mb-20">
                {/* Mission */}
                <div className="bg-black/30 border border-primary/10 p-6 rounded-xl shadow-lg flex items-start gap-5">
                    <img
                        src="/mission.png"
                        alt="Mission"
                        className="w-24 h-24 object-contain drop-shadow-[0_0_12px_#00FF88]"
                    />
                    <div>
                        <h3 className="text-2xl font-bold text-primary mb-3">Our Mission</h3>
                        <p className="text-white/80 leading-relaxed glow-white">
                            To help businesses of all sizes grow influence — not just impressions — through powerful and purpose-driven marketing.
                        </p>
                    </div>
                </div>

                {/* Vision */}
                <div className="bg-black/30 border border-primary/10 p-6 rounded-xl shadow-lg flex items-start gap-5">
                    <img
                        src="/vision.png"
                        alt="Vision"
                        className="w-24 h-24 object-contain drop-shadow-[0_0_12px_#00FF88]"
                    />
                    <div>
                        <h3 className="text-2xl font-bold text-primary mb-3">Our Vision</h3>
                        <p className="text-white/80 leading-relaxed">
                            To become the most loved modern marketing agency for brands who want to change the world.
                        </p>
                    </div>
                </div>
            </section>

            {/* Connect With Us Section */}
            <section className="max-w-4xl mx-auto mb-24 text-center">
                <h2 className="glow-text glow-cursor text-3xl font-bold text-primary mb-6 glow-white">
                    Connect With Us
                </h2>
                <p className="text-white/70 text-lg mb-8 glow-white">
                    Follow us on social media to stay updated with our latest projects and insights.
                </p>

                <div className="glow-text glow-cursor flex justify-center gap-8">
                    {[
                        {
                            name: "Instagram",
                            url: "https://www.instagram.com/yashhpareekk/",
                            icon: "/icons/instagram.png",
                        },
                        {
                            name: "Twitter",
                            url: "https://x.com/Boostonixagency",
                            icon: "/icons/twitter.png",
                        },
                        {
                            name: "LinkedIn",
                            url: "https://www.linkedin.com/in/yash-pareek001",
                            icon: "/icons/linkedin.png",
                        },
                    ].map((item, i) => (
                        <a
                            key={i}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:scale-110 transition-transform"
                        >
                            <img
                                src={item.icon}
                                alt={item.name}
                                className="w-10 h-10 md:w-12 md:h-12 drop-shadow-[0_0_12px_#00FF88aa] hover:drop-shadow-[0_0_24px_#00FF88] transition-all"
                            />
                        </a>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <div className="text-center mt-16">
                <motion.div
                    whileHover={{ scale: 1.08 }}
                    className="inline-block"
                >
                    <Link
                        to="/contact"
                        className="glow-cursor px-8 py-4 bg-primary text-dark font-bold text-lg rounded-full shadow-md hover:shadow-2xl transition"
                    >
                        Let’s Grow Together
                    </Link>
                </motion.div>
            </div>
        </main>
    );
}