function Footer() {
    return (
        <footer className="w-full py-6 px-4 bg-gradient-to-r from-[#18181B]/10 via-[#18181B]/10 to-[#18181B]/10 text-center border-t border-[#18181B]">
            <div className="max-w-2xl mx-auto mb-4">
                <div className="flex md:flex-row justify-center items-center gap-1 md:gap-2 text-sm text-[#00FF88]/80">
                    <a
                        href="/privacy-policy"
                        className="hover:text-green-200 font-semibold transition-colors duration-200"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        PRIVACY POLICY
                    </a>
                    <span className="mx-1 text-green-400 font-bold text-lg select-none">•</span>
                    <a
                        href="/description"
                        className="hover:text-green-200 font-semibold transition-colors duration-200"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        DISCLAIMER
                    </a>
                    <span className="mx-1 text-green-400 font-bold text-lg select-none">•</span>
                    <a
                        href="/terms"
                        className="hover:text-green-200 font-semibold transition-colors duration-200"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        TERMS & POLICY
                    </a>
                </div>
            </div>
            <p className="text-sm opacity-90 tracking-wide text-[#00FF88]">
                © 2025 <span className="font-bold">BOOSTONIX</span>. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;