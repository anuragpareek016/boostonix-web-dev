import { useEffect, useRef, useState } from "react";

const clients = [
    { name: "Swarajya Studios", logo: "/clients/SWARAJYA.png" },
    { name: "Junior Chamber International", logo: "/clients/JCI.png" },
    { name: "Purelax", logo: "/clients/PURELAX.png" },
    { name: "Naturoma", logo: "/clients/NATUROMA.png" },
    { name: "Homedecors Studios", logo: "/clients/HDS.png" },
    // ...add more!
];

// REPEAT 4 times for smoothest loop
const REPEAT = 4;
const items = Array(REPEAT).fill(clients).flat();

export default function ClientsCarousel() {
    const carouselRef = useRef(null);
    const animationFrame = useRef();
    const [gap, setGap] = useState("gap-3 md:gap-8");

    useEffect(() => {
        // Dynamically adjust gap for mobile/desktop
        const updateGap = () => setGap(window.innerWidth < 768 ? "gap-1.5" : "gap-8");
        updateGap();
        window.addEventListener("resize", updateGap);
        return () => window.removeEventListener("resize", updateGap);
    }, []);

    useEffect(() => {
        const el = carouselRef.current;
        if (!el) return;

        // Wait for images to load
        const imgs = el.querySelectorAll("img");
        let loaded = 0;
        const checkLoaded = () => {
            loaded++;
            if (loaded === imgs.length) setTimeout(startScroll, 18);
        };
        imgs.forEach(img => {
            if (img.complete) loaded++;
            else img.addEventListener("load", checkLoaded);
        });
        if (loaded === imgs.length) setTimeout(startScroll, 18);

        let reqId = null, setWidth = 0, scrollPos = 0;

        function startScroll() {
            // Width of one full client set
            setWidth = el.scrollWidth / REPEAT;
            scrollPos = 0;

            function animate() {
                scrollPos += 0.66; // Ultra smooth speed; tweak for taste!
                if (scrollPos >= setWidth) scrollPos -= setWidth;
                el.scrollLeft = scrollPos;
                reqId = requestAnimationFrame(animate);
            }
            animate();
        }

        return () => {
            if (reqId) cancelAnimationFrame(reqId);
            imgs.forEach(img => img.removeEventListener("load", checkLoaded));
        };
    }, []);

    return (
        <section className="w-full py-14 flex flex-col items-center relative">
            <h2 className="text-2xl md:text-4xl font-bold text-primary tracking-tight glow-text text-center drop-shadow-[0_0_14px_#00FF88cc]">
                Trusted by Leading Brands & Startups
            </h2>
            <span className="block mt-3 h-1 w-28 bg-gradient-to-r from-primary via-primary/30 to-primary rounded-full animate-pulse" />
            {/* Left/Right overlay fade */}
            <div className="pointer-events-none absolute top-0 left-0 h-full w-16 z-20"
                 style={{ background: "linear-gradient(90deg,#18181B 40%,transparent 100%)" }} />
            <div className="pointer-events-none absolute top-0 right-0 h-full w-16 z-20"
                 style={{ background: "linear-gradient(270deg,#18181B 40%,transparent 100%)" }} />
            <div
                ref={carouselRef}
                className={`hide-scrollbar w-full max-w-full overflow-x-auto flex ${gap} px-0 py-4`}
                style={{
                    scrollBehavior: "auto",
                    WebkitOverflowScrolling: "touch",
                    userSelect: "none",
                    pointerEvents: "none",
                }}
            >
                {items.map((client, i) => (
                    <div
                        key={i}
                        className="flex-shrink-0 flex flex-col items-center justify-center"
                        style={{
                            width: "130px",
                            minWidth: "95px",
                        }}
                    >
                        <img
                            src={client.logo}
                            alt={client.name}
                            className="w-20 h-20 md:w-36 md:h-36 object-contain drop-shadow-lg transition duration-300 ease-in-out"
                            style={{
                                filter: `
                                    drop-shadow(0 0 12px #20fc9975)
                                    drop-shadow(0 0 32px #20fc9955)
                                    drop-shadow(0 0 64px #20fc9910)
                                `,
                                transition: "filter 0.32s",
                            }}
                        />
                        <span className="glow-white mt-2 text-xs md:text-sm text-white font-mono">{client.name}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}