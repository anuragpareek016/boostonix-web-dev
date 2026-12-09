import { useState, useEffect } from "react";

export default function ScrollToTopButton() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => setShow(window.scrollY > 240);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleClick = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <button
            onClick={handleClick}
            className={`
                fixed bottom-7 left-7 z-50 rounded-full p-2
                transition-all duration-160
                ${show ? "opacity-80 scale-100 pointer-events-auto" : "opacity-0 scale-90 pointer-events-none"}
                hover:bg-[#18181B]/90
            `}
            aria-label="Go to top"
        >
            <img
                src="/arrow.png"    // put the arrow.png in your public/ folder!
                alt="Go to top"
                className="w-12 h-12 md:w-12 md:h-12 w-9 h-9 svg-glow-soft opacity-40 md:opacity-100"
                draggable={false}
            />
        </button>
    );
}