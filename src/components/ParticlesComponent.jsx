import Particles, { initParticlesEngine } from "@tsparticles/react";
import { useEffect, useMemo, useState } from "react";
import { loadSlim } from "@tsparticles/slim";

const ParticlesComponent = () => {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const options = useMemo(
        () => ({
            background: {
                color: { value: "#18181B" },
            },
            fpsLimit: 60,
            interactivity: {
                events: {
                    onClick: { enable: true, mode: "push" },
                    onHover: { enable: true, mode: "grab" },
                },
                modes: {
                    repulse: { distance: 400, duration: 0.4 },
                    grab: { distance: 150 },
                    push: { quantity: 2 },
                },
            },
            particles: {
                color: { value: "#00FF88" },
                links: {
                    color: "#00FF88",
                    distance: 150,
                    enable: true,
                    opacity: 0.3,
                    width: 1,
                },
                move: {
                    direction: "top-right",
                    enable: true,
                    outModes: { default: "out" },
                    random: false,
                    speed: 1.2,
                    straight: false,
                },
                number: {
                    density: { enable: true, area: 900 },
                    value: 90,
                },
                opacity: { value: 0.6 },
                shape: { type: "circle" },
                size: { value: { min: 1, max: 4 } },
            },
            detectRetina: true,
        }),
        []
    );

    return (
        <Particles
            id="tsparticles-fixed"
            particlesLoaded={(c) => {}}
            options={options}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                zIndex: 0,
                pointerEvents: "none"
            }}
        />
    );
};

export default ParticlesComponent;