import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        q: "What makes BOOSTONIX different from other agencies?",
        a: "We blend technology, creativity, and data. You get beautiful work that also performs. No ‘cookie cutter’ solutions—everything is tailored to your goals."
    },
    {
        q: "Can you guarantee results?",
        a: "We guarantee effort, transparency, and data-driven growth. Marketing is never magic, but our proven process maximizes your ROI with real numbers."
    },
    {
        q: "How do we get started?",
        a: "Just contact us! We'll set up a free discovery call, listen to your needs, and propose a plan—no pressure, no jargon."
    },
    {
        q: "Do you work with startups or just big brands?",
        a: "We love both! Whether you're a fast-growing startup or a global brand, we’ll tailor our approach to fit your scale and ambition."
    },
    {
        q: "Is my data safe with you?",
        a: "Absolutely. We use best-in-class security practices and never share or sell your data—your trust is our reputation."
    },
];

export default function FAQSection() {
    const [open, setOpen] = useState([]);

    const toggle = idx => setOpen(prev =>
        prev.includes(idx)
            ? prev.filter(i => i !== idx)
            : [...prev, idx]
    );

    return (
        <section className="pt-24 w-full flex flex-col items-center pb-10 md:py-28">
            <h2 className="text-2xl md:text-4xl font-bold text-primary text-center mb-5 md:mb-10 glow-text">
                Frequently Asked Questions
            </h2>
            <div className="w-full max-w-sm md:max-w-2xl mx-auto space-y-3">
                {faqs.map((faq, idx) => {
                    const isOpen = open.includes(idx);
                    return (
                        <div
                            key={idx}
                            className={`relative group bg-[#232832]/10 rounded-xl md:rounded-2xl shadow-xl border border-primary/10 backdrop-blur-md
                                ${isOpen ? "ring-2 ring-[#20fc99]/40" : "hover:ring-1 hover:ring-primary/20"}
                                transition-all`}
                        >
                            {/* Neon accent bar */}
                            <motion.div
                                initial={false}
                                animate={{ width: isOpen ? "5px" : "0px", opacity: isOpen ? 1 : 0 }}
                                transition={{ duration: 0.22 }}
                                className="absolute left-0 top-0 bottom-0 rounded-l-xl"
                            />

                            <button
                                onClick={() => toggle(idx)}
                                className="w-full flex justify-between items-center px-4 md:px-7 py-3 md:py-5 text-left focus:outline-none rounded-xl md:rounded-2xl select-text
                                    transition-all duration-200"
                                aria-expanded={isOpen}
                                tabIndex={0}
                            >
                                <span className={`text-base md:text-xl font-semibold transition 
                                    ${isOpen ? "text-[#20fc99] glow-text drop-shadow-[0_0_8px_#20fc99aa]" : "text-primary group-hover:text-[#20fc99]/90"}`}>
                                    {faq.q}
                                </span>
                                <motion.span
                                    animate={{
                                        rotate: isOpen ? 180 : 0,
                                        scale: isOpen ? 1.04 : 1,
                                        filter: isOpen ? "drop-shadow(0 0 7px #20fc99)" : "none"
                                    }}
                                    transition={{ type: "spring", stiffness: 340, damping: 24 }}
                                    className="ml-1 md:ml-2"
                                >
                                    <ChevronDown className="w-5 h-5 md:w-7 md:h-7 transition" />
                                </motion.span>
                            </button>

                            {/* FAQ answer with smooth animation */}
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        key="faq-content"
                                        initial={{ opacity: 0, scale: 0.97, y: -10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.97, y: -10 }}
                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                        className="px-4 md:px-7 pb-3 md:pb-5 pt-1 text-sm md:text-lg text-white/90 leading-relaxed"
                                    >
                                        {faq.a}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}