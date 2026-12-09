import HeroSection from "../components/HeroSection";
import ShowcaseCube from "../components/ShowcaseCube";
import ServiceCardsSection from "../components/ServiceCardsSection";
import ClientsCarousel from "../components/ClientsCarousel";
import AboutQuickSection from "../components/AboutQuickSection";
import ProcessTimelineSection from "../components/ProcessTimelineSection";
import SuccessStoriesSection from "../components/SuccessStoriesSection";
import TestimonialsSection from "../components/TestimonialsSection";
// import TeamPreviewSection from "../components/TeamPreviewSection";
import FeaturedBlogSection from "../components/FeaturedBlogSection";
import FAQSection from "../components/FAQSection";
import StickyCTABar from "../components/StickyCTABar";
import StoryScrollerSection from "../components/StoryScrollerSection";

function Home() {
    return (
        <div className="pt-20 min-h-screen text-white">
            {/*<ShowcaseCube />*/}
            <StoryScrollerSection />
            <ClientsCarousel />
            <AboutQuickSection />
            <ProcessTimelineSection />
            <SuccessStoriesSection />
            {/*<TeamPreviewSection />*/}
            <FeaturedBlogSection />
            {/*<TestimonialsSection />*/}
            <FAQSection />
            <div className="h-24 md:h-32" />
            <StickyCTABar />
        </div>
    );
}
export default Home;