import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Use custom stats for your agency!
const stats = [
    { label: "Projects Delivered", value: 72 },
    { label: "Brands Empowered", value: 25 },
    { label: "Leads Generated", value: 4300 },
    { label: "Avg. ROI Achieved", value: "220%" },
];


function StatCounter({ value }) {
    const [count, setCount] = useState(0);
    const ref = useRef();

    useEffect(() => {
        let start = 0;
        let end = typeof value === "number" ? value : parseInt(value);
        let duration = 900;
        let increment = end / (duration / 20);

        function update() {
            start += increment;
            if ((increment > 0 && start >= end) || (increment < 0 && start <= end)) {
                setCount(end);
            } else {
                setCount(Math.round(start));
                ref.current = setTimeout(update, 20);
            }
        }
        update();
        return () => clearTimeout(ref.current);
    }, [value]);

    return (
        <span>
            {typeof value === "string" ? value : count}
            {typeof value === "number" && value >= 1000 ? "+" : ""}
        </span>
    );
}

export default function SuccessStoriesSection() {
    return (
        <section className="w-full py-16 flex flex-col items-center">
            <h2 className="tracking-tight drop-shadow-[0_0_14px_#00FF88cc] text-3xl md:text-4xl font-bold text-primary text-center glow-text">
                Our Success Stories
            </h2>
            <span className="block mt-3 h-1 w-28 bg-gradient-to-r from-primary via-primary/30 to-primary rounded-full animate-pulse" />
            {/* Stats Row */}
            <div className="glow-white grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl w-full mb-12">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ delay: idx * 0.2, duration: 0.6, type: "spring" }}
                        viewport={{ once: true, amount: 0.6 }}
                        className="flex flex-col items-center  rounded-2xl px-5 py-8 shadow hover:shadow-xl"
                    >
                        <span className="text-3xl md:text-4xl font-black text-primary mb-2 drop-shadow glow-text">
                            <StatCounter value={stat.value} />
                        </span>
                        <span className="text-white/80 text-sm md:text-base text-center">
                            {stat.label}
                        </span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}