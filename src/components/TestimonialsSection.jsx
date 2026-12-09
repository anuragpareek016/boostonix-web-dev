import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
    {
        name: "Ghanshyam Pareek",
        role: "FOunder & CEO, Swarajya Studios",
        text: "BOOSTONIX truly transformed our campaigns! Their creativity and data-driven approach led to a 2x growth in engagement.",
        avatar: "/clients/SWARAJYA.png"
    },
    {
        name: "Nimisha Jain",
        role: "President, JCI",
        text: "Fast, professional, and always supportive partnering with BOOSTONIX has been a game-changer for our online presence.",
        avatar: "/clients/JCI.png"
    },
    {
        name: "Aashish Agarwal",
        role: "Founder, Naturoma",
        text: "The team at BOOSTONIX just gets our vision. The branding and web design exceeded every expectation.",
        avatar: "/clients/NATUROMA.png"
    },
    // Add more!
];

export default function TestimonialsSection() {
    const [current, setCurrent] = useState(0);
    const timeoutRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (!isPaused) {
            timeoutRef.current = setTimeout(() => {
                setCurrent((c) => (c + 1) % testimonials.length);
            }, 3000);
        }
        return () => clearTimeout(timeoutRef.current);
    }, [current, isPaused]);

    return (
        <section className="py-28 w-full bg-gradient-to-b flex flex-col items-center ">
            <h2 className="text-3xl md:text-4xl font-bold text-primary text-center glow-text tracking-tight drop-shadow-[0_0_14px_#00FF88cc]">
                What Our Clients Say
            </h2>
            <span className="block mt-3 h-1 w-28 bg-gradient-to-r from-primary via-primary/30 to-primary rounded-full animate-pulse" />
            <div
                className="w-full max-w-2xl flex justify-center items-center relative min-h-[300px]"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={() => setIsPaused(true)}
                onTouchEnd={() => setIsPaused(false)}
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, x: 70, scale: 0.95, filter: "blur(5px)" }}
                        animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, x: -70, scale: 0.93, filter: "blur(5px)" }}
                        transition={{ duration: 0.65, ease: [0.4, 0.95, 0.56, 1.2] }}
                        className="rounded-2xl px-7 py-10  flex flex-col items-center text-center min-w-0 w-full relative overflow-visible"
                    >
                        {/* Avatar with neon ring */}
                        <div className="relative mb-4 z-10">
                            {/* Gradient Glow Ring */}
                            <span
                                className="
                                        absolute inset-0
                                        pointer-events-none
                                        z-0
                                        "
                                style={{
                                    // You can tweak the gradient stops and colors!
                                    filter: "blur(6px)",
                                    opacity: 0.8,
                                }}
                            />
                            {/* Avatar */}
                            <img
                                src={testimonials[current].avatar}
                                alt={testimonials[current].name}
                                className="w-16 h-16 md:w-24 md:h-24 rounded-lg object-contain relative z-10 "
                                style={{
                                    boxShadow: "0 0 0px #00ff88, 0 0 144px #00ff8888",
                                }}
                            />
                        </div>
                        <div className="relative z-10">
                            <div className="text-lg md:text-xl text-white/90 italic mb-2 font-medium leading-relaxed" style={{ textShadow: "0 0 10px #20fc9980" }}>
                                "{testimonials[current].text}"
                            </div>
                            <div className="text-primary font-bold">{testimonials[current].name}</div>
                            <div className="text-white/60 text-xs md:text-sm">{testimonials[current].role}</div>
                        </div>
                    </motion.div>
                </AnimatePresence>
                {/* Dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            className={`w-2.5 h-2.5 rounded-full ring-1 ring-primary transition duration-200
                                ${i === current ? "bg-primary shadow-lg scale-125" : "bg-primary/20"}`}
                            onClick={() => setCurrent(i)}
                            aria-label={`Show testimonial ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}