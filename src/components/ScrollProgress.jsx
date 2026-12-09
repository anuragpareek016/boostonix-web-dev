import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

export default function ScrollProgress() {
    const controls = useAnimation();
    const [scroll, setScroll] = useState(0);

    useEffect(() => {
        const updateScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const percent = (scrollTop / docHeight) * 100;
            setScroll(percent);
            controls.start({ width: `${percent}%` });
        };

        window.addEventListener("scroll", updateScroll);
        return () => window.removeEventListener("scroll", updateScroll);
    }, [controls]);

    return (
        <div className="fixed top-0 left-0 w-full z-[9999] pointer-events-none">
            <motion.div
                className="h-1 bg-gradient-to-r from-[#00FF88] via-[#00ff8877] to-transparent shadow-[0_0_14px_#00FF88]"
                initial={{ width: "0%" }}
                animate={controls}
                transition={{ type: "spring", stiffness: 80, damping: 20, mass: 0.5 }}
            />
        </div>
    );
}