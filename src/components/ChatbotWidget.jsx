import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import chatbotIcon from "/chatbot-icon.png";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Rnd } from "react-rnd";


// Helper to detect mobile (client-side)
const isMobile = () =>
    typeof window !== "undefined" && window.innerWidth < 768;

export default function ChatbotWidget() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        { sender: "ai", text: "Hi! How can I help you today?" },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const chatEndRef = useRef(null);

    // Responsive check
    const mobile = isMobile();

    // Backend URL
    const BACKEND_URL =
        import.meta.env.VITE_BACKEND_URL || "http://localhost:7001";

    // Scroll to last message
    const scrollToBottom = () => {
        setTimeout(() => {
            chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    };

    // Send message
    const handleSubmit = async (e) => {
        e.preventDefault();
        const userMsg = input.trim();
        if (!userMsg || loading) return;
        setMessages((m) => [...m, { sender: "user", text: userMsg }]);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch(`${BACKEND_URL}/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMsg }),
            });
            const data = await res.json();
            setMessages((m) => [
                ...m,
                { sender: "ai", text: data.reply || "Sorry, no response!" },
            ]);
        } catch (err) {
            setMessages((m) => [
                ...m,
                { sender: "ai", text: "Sorry, something went wrong!" },
            ]);
        } finally {
            setLoading(false);
            scrollToBottom();
        }
    };

    // Neon/3D classes
    const borderClass =
        "bg-gradient-to-br from-#18181B via-#18181B to-#18181B animate-pulse";
    const bubbleAI =
        "bg-gradient-to-br from-black via-neutral-900 to-emerald-800 dark:from-black dark:via-neutral-900 dark:to-emerald-800 shadow-lg text-green-200 border border-emerald-600/70";
    const bubbleUser =
        "bg-gradient-to-br from-emerald-300 to-lime-300 dark:from-emerald-700 dark:to-lime-600 shadow-lg text-black dark:text-lime-100 border border-lime-300/80";

    return (
        <>
            {/* Floating ChatBot Button (always visible) */}
            <motion.button
                className={`fixed bottom-5 right-5 z-50 ${
                    mobile ? "w-14 h-14" : "w-16 h-16"
                } rounded-full flex items-center justify-center shadow-2xl border-0.3 border-white/1`}
                style={{
                    filter: "drop-shadow(0 2px 12px #22c55e66)",
                }}
                whileHover={{
                    scale: 1.08,
                    rotate: open ? -4 : 4,
                }}
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close Chatbot" : "Open Chatbot"}
            >
                <motion.img
                    src={chatbotIcon}
                    alt="Chatbot"
                    className="w-8 h-8"
                    whileHover={{ scale: 1.16, rotate: open ? 8 : -6 }}
                />
            </motion.button>

            {/* Chatbot Modal and Background Blur */}
            <AnimatePresence>
                {open && (
                    <>
                        {/* Fullscreen blurred overlay on mobile */}
                        {mobile && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="fixed inset-0 z-40 bg-black/30 backdrop-blur-md"
                                onClick={() => setOpen(false)}
                            />
                        )}

                        <motion.div
                            initial={{ opacity: 0, y: mobile ? 40 : 120, scale: mobile ? 1 : 0.88 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: mobile ? 40 : 120, scale: mobile ? 0.96 : 0.9 }}
                            transition={{ type: "spring", stiffness: 180, damping: 24 }}
                            // 👇 Add margin-bottom and margin-right so the modal is never on top of the button
                            className={`fixed z-50 ${
                                mobile
                                    ? "inset-x-2 bottom-10 mx-auto w-[98vw] max-w-sm mb-6"
                                    : "bottom-32 right-10 w-[96vw] max-w-md mb-0 mr-1"
                            }`}
                            style={{ pointerEvents: "auto" }}
                        >
                            {/* 3D Animated Border */}
                            <div className={`${borderClass}`}>
                                {/* Glass Effect Card */}
                                <div className="rounded-[22px] backdrop-blur-xl bg-black/90 dark:bg-black/95 flex flex-col">
                                    {/* Header */}
                                    <div className="flex items-center justify-between px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={chatbotIcon}
                                                alt="Chatbot"
                                                className="w-8 h-8 drop-shadow-md"
                                            />
                                            <span
                                                className="font-bold text-green-200 text-xl tracking-tight drop-shadow-sm"
                                                style={{
                                                    letterSpacing: ".02em",
                                                    textShadow: "0 2px 16px #84cc16d0",
                                                }}
                                            >
                                                Booster
                                            </span>
                                        </div>

                                    </div>
                                    {/* Chat Area */}
                                    <div className="flex-1 px-4 py-3 overflow-y-auto min-h-[260px] max-h-[350px] flex flex-col gap-2">
                                        {messages.map((m, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, x: m.sender === "user" ? 48 : -48 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ type: "spring", duration: 0.32 }}
                                                className={`max-w-[81%] px-4 py-2 rounded-2xl text-sm ${
                                                    m.sender === "user"
                                                        ? `${bubbleUser} self-end`
                                                        : `${bubbleAI} self-start`
                                                }`}
                                                style={{
                                                    boxShadow:
                                                        m.sender === "user"
                                                            ? "0 3px 12px 0 #84cc1688, 0 1px 6px #a3e63544"
                                                            : "0 3px 14px 0 #10b98180, 0 1.5px 7px #22d3ee60",
                                                    border:
                                                        m.sender === "ai"
                                                            ? "1.5px solid #10b981"
                                                            : "1.5px solid #a3e635",
                                                }}
                                            >
                                                {m.sender === "ai" ? (
                                                    <div className="prose-boostonix prose-sm max-w-none">
                                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                            {m.text}
                                                        </ReactMarkdown>
                                                    </div>
                                                ) : (
                                                    m.text
                                                )}
                                            </motion.div>
                                        ))}
                                        {loading && (
                                            <motion.div
                                                className="self-start text-lime-400 dark:text-emerald-300 italic pl-1"
                                                initial={{ opacity: 0.5, scale: 0.85 }}
                                                animate={{ opacity: 1, scale: 1.06 }}
                                                transition={{ yoyo: Infinity, duration: 0.7 }}
                                            >
                                                <TypingLoader />
                                            </motion.div>
                                        )}
                                        <div ref={chatEndRef} />
                                    </div>
                                    {/* Input */}
                                    <form
                                        className="flex items-center gap-2 px-3 py-3 rounded-3xl"
                                        onSubmit={handleSubmit}
                                        style={{
                                            // background: "linear-gradient(90deg, #ecfdf508 80%, #22c55e0c 100%)",
                                        }}
                                    >
                                        <input
                                            className="flex-1 px-3 py-2 rounded-lg border border-lime-300 dark:bg-[#151B28] dark:border-emerald-800 focus:outline-none text-base shadow-inner"
                                            placeholder="Type your message…"
                                            value={input}
                                            onChange={(e) => setInput(e.target.value)}
                                            disabled={loading}
                                            style={{
                                                fontWeight: 500,
                                                fontFamily: "inherit",
                                                background: "rgba(20,20,20,0.63)",
                                                color: "#bbf7d0",
                                            }}
                                        />
                                        <AnimatedSendButton loading={loading} disabled={!input.trim() || loading} />
                                    </form>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

// Typing Loader
function TypingLoader() {
    return (
        <span className="inline-flex gap-0.5">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-bounce" style={{ animationDelay: "0.13s" }} />
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-bounce" style={{ animationDelay: "0.26s" }} />
        </span>
    );
}

// Animated Send Button
function AnimatedSendButton({ loading, disabled }) {
    return (
        <motion.button
            type="submit"
            className="rounded-full p-0.5 bg-gradient-to-tr from-lime-500 to-emerald-600 shadow-xl border-2 border-white"
            style={{
                boxShadow: "0 4px 24px #22c55e77, 0 0.5px 1px 0 #fff4",
                outline: "none",
            }}
            whileTap={{ scale: 0.92, rotate: -12 }}
            whileHover={!disabled && !loading ? { scale: 1.12, rotate: 18 } : {}}
            disabled={loading || disabled}
            aria-label="Send"
        >
            <motion.span
                className="block px-4 py-2 text-white text-lg font-semibold drop-shadow"
                animate={loading ? { x: [0, 8, 0] } : {}}
                transition={{ repeat: loading ? Infinity : 0, duration: 0.5, ease: "easeInOut" }}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={23}
                    height={23}
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <g>
                        <path
                            d="M3.5 21L21 12L3.5 3V10.5L17 12L3.5 13.5V21Z"
                            fill="currentColor"
                        />
                    </g>
                </svg>
            </motion.span>
        </motion.button>
    );
}