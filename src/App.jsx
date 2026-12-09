import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import ParticlesComponent from "./components/ParticlesComponent";
import CustomCursor from "./components/CustomCursor";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import HeroSection from "./components/HeroSection";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails.jsx";
import AdminBlogs from "./pages/AdminBlogs.jsx";
import AdminLogin from "./pages/AdminLogin";
import ScrollProgress from "./components/ScrollProgress";
import { AdminProvider } from "./context/AdminContext";
import { useAdmin } from "./context/AdminContext.jsx";
import PageTransition from "./components/PageTransition";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Description from "./pages/Disclaimer";
import TermsPolicy from "./pages/TermsPolicy";
import ErrorFallback from "./pages/ErrorFallback";
import ScrollToTop from "./components/ScrollToTop";
import ChatbotWidget from "./components/ChatbotWidget";
import ScrollToTopButton from "./components/ScrollToTopButton";


// Wrapper for Home + HeroSection
function HomeWithHero() {
    return (
        <>
            <HeroSection />
            <Home />
        </>
    );
}

function AppContent() {
    const location = useLocation();
    const isAdminRoute = location.pathname.startsWith("/admin");

    // Standalone pages: no navbar/footer
    const standalonePaths = [
        "/privacy-policy",
        "/description",
        "/terms",
    ];

    // Recognized app pages (for error detection)
    const knownPages = [
        "/", "/services", "/about", "/blogs", "/contact", "/admin", "/admin/blogs",
        ...standalonePaths,
    ];

    // Also match dynamic blog details: /blogs/:slug
    const isBlogDetail = /^\/blogs\/[^/]+$/.test(location.pathname);

    // Detect unknown/error page
    const isErrorPage = (
        !knownPages.includes(location.pathname) &&
        !isBlogDetail
    );

    // Hide navbar/footer if admin, standalone, or error page
    const isStandalonePage = standalonePaths.includes(location.pathname) || isErrorPage;
    const { isAdmin } = useAdmin();

    return (
        <>
            <ScrollProgress />
            <CustomCursor />
            <ParticlesComponent />

            {/* Hide NavBar on admin, standalone, and error pages */}
            {!isAdminRoute && !isStandalonePage && <NavBar />}

            <div className="flex flex-col min-h-screen pt-20 relative z-10">
                <div className="flex-1 w-full">
                    <AnimatePresence mode="wait" initial={false}>
                        <Routes location={location} key={location.pathname}>
                            {/* Home + Hero */}
                            <Route path="/" element={
                                <PageTransition><HomeWithHero /></PageTransition>
                            } />
                            <Route path="/services" element={
                                <PageTransition><Services /></PageTransition>
                            } />
                            <Route path="/about" element={
                                <PageTransition><About /></PageTransition>
                            } />
                            <Route path="/blogs" element={
                                <PageTransition><Blogs /></PageTransition>
                            } />
                            <Route path="/blogs/:slug" element={
                                <PageTransition><BlogDetails /></PageTransition>
                            } />

                            {/* Admin */}
                            <Route path="/admin" element={
                                <PageTransition><AdminLogin /></PageTransition>
                            } />
                            <Route
                                path="/admin/blogs"
                                element={
                                    <PageTransition>
                                        {isAdmin ? <AdminBlogs /> : <Navigate to="/admin" replace />}
                                    </PageTransition>
                                }
                            />
                            <Route path="/contact" element={
                                <PageTransition><Contact /></PageTransition>
                            } />

                            {/* Standalone Pages (no navbar/footer) */}
                            <Route path="/privacy-policy" element={
                                <PageTransition><PrivacyPolicy /></PageTransition>
                            } />
                            <Route path="/description" element={
                                <PageTransition><Description /></PageTransition>
                            } />
                            <Route path="/terms" element={
                                <PageTransition><TermsPolicy /></PageTransition>
                            } />

                            {/* Catch all: Error Fallback / 404 Page */}
                            <Route path="*" element={<ErrorFallback />} />
                        </Routes>
                    </AnimatePresence>
                </div>
                {/* Hide Footer on admin, standalone, and error pages */}
                {!isAdminRoute && !isStandalonePage && (
                    <>
                        <Footer />
                        <ScrollToTopButton />
                        <ChatbotWidget />
                    </>
                )}
            </div>
        </>
    );
}

function App() {
    return (
        <AdminProvider>
            <Router basename={import.meta.env.BASE_URL}>
                <ScrollToTop />  {/* 👈 Add this line! */}
                <AppContent />
            </Router>
        </AdminProvider>
    );
}

export default App;