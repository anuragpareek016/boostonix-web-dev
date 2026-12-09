import React, { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    const [isDesktop, setIsDesktop] = useState(true);
    const [isNegative, setIsNegative] = useState(false); // NEW

    useEffect(() => {
        const checkDevice = () => {
            setIsDesktop(window.innerWidth > 768); // Only show on desktop
        };
        checkDevice(); // initial
        window.addEventListener("resize", checkDevice);
        return () => window.removeEventListener("resize", checkDevice);
    }, []);

    useEffect(() => {
        const moveCursor = (e) => {
            const tipOffsetX = 0;
            const tipOffsetY = 14;
            if (cursorRef.current) {
                cursorRef.current.style.left = `${e.clientX - tipOffsetX}px`;
                cursorRef.current.style.top = `${e.clientY - tipOffsetY}px`;
            }
        };

        if (isDesktop) {
            document.addEventListener("mousemove", moveCursor);
        }

        return () => {
            document.removeEventListener("mousemove", moveCursor);
        };
    }, [isDesktop]);

    // --- NEW: Detect hovering over "glow-cursor" elements ---
    useEffect(() => {
        function handleMouseOver(e) {
            // Check if any parent has "glow-cursor" class
            let el = e.target;
            let found = false;
            while (el && el !== document.body) {
                if (el.classList && el.classList.contains("glow-cursor")) {
                    found = true;
                    break;
                }
                el = el.parentElement;
            }
            setIsNegative(found);
        }
        window.addEventListener("mouseover", handleMouseOver);
        return () => window.removeEventListener("mouseover", handleMouseOver);
    }, []);

    if (!isDesktop) return null;

    let cursorClass = "custom-cursor-image";
    if (isHovering) cursorClass += " custom-cursor-hover";
    if (isClicking) cursorClass += " custom-cursor-click";
    if (isNegative) cursorClass += " custom-cursor-negative"; // NEW

    return (
        <div ref={cursorRef} className={cursorClass}>
            <div className="cursor-glow"></div>
            <img
                src="/cursor.png"
                alt="Cursor"
                className="cursor-img"
                draggable="false"
                style={{
                    width: 25,
                    height: 25,
                    pointerEvents: "none",
                    userSelect: "none",
                }}
            />
        </div>
    );
};

export default CustomCursor;