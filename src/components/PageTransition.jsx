import { motion } from "framer-motion";

const fadeBlur = {
    initial: {
        opacity: 0,
        filter: "blur(24px)",
    },
    animate: {
        opacity: 1,
        filter: "blur(0px)",
        transition: {
            opacity: { duration: 0.48, ease: [0.4, 0, 0.2, 1] },
            filter: { duration: 0.48, ease: [0.4, 0, 0.2, 1] },
        },
    },
    exit: {
        opacity: 0,
        filter: "blur(24px)",
        transition: {
            opacity: { duration: 0.36, ease: [0.77, 0, 0.18, 1] },
            filter: { duration: 0.36, ease: [0.77, 0, 0.18, 1] },
        },
    },
};

export default function PageTransition({ children }) {
    return (
        <motion.div
            variants={fadeBlur}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
                height: "100%",
                willChange: "opacity, filter",
                position: "relative",
            }}
        >
            {children}
        </motion.div>
    );
}