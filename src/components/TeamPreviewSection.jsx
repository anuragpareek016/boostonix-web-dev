import { motion } from "framer-motion";

// Replace with real team member data & photos!
const team = [
    {
        name: "Anurag Sharma",
        title: "Founder & Creative Head",
        blurb: "Dreams in pixels, thinks in brands. Always chasing that next 'aha!' moment.",
        avatar: "/team/anurag.png", // add photo in /public/team/
        linkedin: "https://linkedin.com/in/yourprofile",
    },
    {
        name: "Priya Singh",
        title: "Digital Marketing Lead",
        blurb: "Turning numbers into narratives—SEO whisperer, social maven, analytics ninja.",
        avatar: "/team/priya.png",
        linkedin: "https://linkedin.com/in/priyasingh",
    },
    {
        name: "Rahul Verma",
        title: "Lead Developer",
        blurb: "Can code in his sleep. Frontend, backend, caffeine—repeat.",
        avatar: "/team/rahul.png",
        linkedin: "https://linkedin.com/in/rahulverma",
    },
];

export default function TeamPreviewSection() {
    return (
        <section className="w-full py-16 bg-gradient-to-b from-[#18181B] via-[#232832] to-[#18181B] flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-10 glow-text">
                Meet The BOOSTONIX Team
            </h2>
            <div className="flex flex-col sm:flex-row flex-wrap gap-8 justify-center items-center w-full max-w-5xl">
                {team.map((member, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ y: 40, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: idx * 0.18, duration: 0.6, type: "spring" }}
                        viewport={{ once: true, amount: 0.4 }}
                        className="bg-[#232832]/80 border border-primary/20 rounded-2xl px-7 py-8 shadow-lg flex flex-col items-center text-center w-full sm:w-[330px]"
                    >
                        <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-20 h-20 rounded-full object-cover border border-primary/50 mb-3"
                        />
                        <div className="text-xl font-bold text-primary mb-1">{member.name}</div>
                        <div className="text-white/80 text-base mb-2">{member.title}</div>
                        <div className="text-white/60 text-sm mb-4">{member.blurb}</div>
                        {member.linkedin && (
                            <a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary underline text-sm hover:text-green-300"
                            >
                                LinkedIn
                            </a>
                        )}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}