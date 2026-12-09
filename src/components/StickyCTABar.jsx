import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function StickyCTABar() {
    const [visible, setVisible] = useState(true);
    const [scrollDir, setScrollDir] = useState("up");
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        let lastScroll = window.scrollY;
        const handleScroll = () => {
            const current = window.scrollY;
            if (current > lastScroll) setScrollDir("down");
            else setScrollDir("up");
            setVisible(current < 100 || scrollDir === "up");
            lastScroll = current;
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
        // eslint-disable-next-line
    }, [scrollDir]);

    // Hide CTA bar on /contact and /admin routes
    if (location.pathname === "/contact" || location.pathname.startsWith("/admin")) return null;

    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={visible ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="fixed bottom-0 left-0 w-full flex justify-center z-50 pointer-events-none
    sm:bottom-0 sm:left-0
    max-sm:px-1 max-sm:pb-1"
        >
            <div className="pointer-events-auto flex items-center gap-4 bg-primary/95 shadow-2xl rounded-t-2xl px-6 py-3 max-w-md w-full mx-auto mb-2">
                <span className="font-bold text-dark text-lg flex-1">Ready to grow with BOOSTONIX?</span>
                <button
                    className="bg-dark text-primary font-bold px-6 py-2 rounded-full shadow-md hover:bg-gray-900 hover:scale-105 transition"
                    onClick={() => navigate("/contact")}
                >
                    Let's Talk!
                </button>
            </div>
        </motion.div>
    );
}