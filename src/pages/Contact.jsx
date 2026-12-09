import { motion } from "framer-motion";
import { useRef } from "react";
import toast from "react-hot-toast";

export default function Contact() {
    const nameRef = useRef();
    const emailRef = useRef();
    const phoneRef = useRef();
    const messageRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();

        const name = nameRef.current.value;
        const email = emailRef.current.value;
        const phone = phoneRef.current.value;
        const message = messageRef.current.value;

        const whatsappMessage =
            "👋 *New BOOSTONIX Inquiry*\n\n" +
            `👤 *Name:* ${name}\n` +
            `📧 *Email:* ${email}\n` +
            `📞 *Phone:* ${phone}\n` +
            `💬 *Message:* ${message}`;

        const whatsappNumber = "918486259416";
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(url, "_blank");
        toast.success("Opening WhatsApp with your message ✅");

        // Reset form
        nameRef.current.value = "";
        emailRef.current.value = "";
        phoneRef.current.value = "";
        messageRef.current.value = "";
    };

    return (
        <main className="w-full min-h-screen bg-[#0d0d0d]/5 py-24 px-4 md:px-12 text-white relative">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
                {/* Left Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="glow-cursor text-4xl md:text-5xl font-bold text-primary glow-text mb-6 text-center sm:text-left">
                        Let’s Connect
                    </h1>
                    <p className="glow-white text-white/80 leading-relaxed mb-8 text-center sm:text-left">
                        Whether you're curious about services, partnerships, or just want to say hi — we’re always ready to talk.
                    </p>

                    <div className="space-y-4 font-poppins text-white/80 text-base mx-auto sm:mx-0 max-w-max">
                        <div className="glow-white flex items-center gap-3">
                            <img src="/icons/location.png" alt="Location" className="w-6 h-6" />
                            <span><strong>Address:</strong> Guwahati, Assam, India</span>
                        </div>
                        <div className="glow-white flex items-center gap-3">
                            <img src="/icons/phone.png" alt="Phone" className="w-6 h-6" />
                            <span><strong>Phone:</strong> +91-8486259416</span>
                        </div>
                        <div className="glow-white flex items-center gap-3">
                            <img src="/icons/email.png" alt="Email" className="w-6 h-6" />
                            <span><strong>Email:</strong> ceo@boostonix.agency</span>
                        </div>
                        <div className="glow-white flex items-center gap-3">
                            <img src="/icons/clock.png" alt="Hours" className="w-6 h-6" />
                            <span><strong>Hours:</strong> Mon-Sat | 10am - 6pm IST</span>
                        </div>
                    </div>


                    {/* WhatsApp QR Code */}
                    <div className="glow-white mt-8 flex flex-col items-center sm:items-start ml-0 sm:ml-0">
                        <img src="/whatsapp-qr.png" alt="Scan to WhatsApp" className="w-32 rounded-md shadow-lg mb-2" />
                        <p className="text-sm text-white/60">Scan to message us directly</p>
                    </div>
                </motion.div>

                {/* Form */}
                <motion.form
                    className="glass-form p-8 rounded-2xl shadow-2xl space-y-6"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    onSubmit={handleSubmit}
                >
                    <input ref={nameRef} type="text" placeholder="Your Name" className="form-input" required />
                    <input ref={emailRef} type="email" placeholder="Email Address" className="form-input" required />
                    <input ref={phoneRef} type="tel" placeholder="Phone Number" className="form-input" required />
                    <textarea ref={messageRef} placeholder="Your Message..." rows={5} className="form-textarea" required />
                    <button
                        type="submit"
                        className="glow-text glow-cursor w-full mt-2 bg-primary text-dark font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all"
                    >
                        Send Message
                    </button>
                </motion.form>
            </div>

            {/* Google Map Embed */}
            <div className="mt-20 w-full max-w-6xl mx-auto rounded-xl overflow-hidden shadow-xl">
                <iframe
                    className="w-full h-[320px] rounded-xl"
                    src="https://maps.google.com/maps?q=FancyBazar,Guwahati,Assam&z=15&output=embed"
                    loading="eager"
                    allowFullScreen
                />
            </div>
        </main>
    );
}