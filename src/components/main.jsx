import HeroSection from "./main/herosection";
import Services from "./main/services";
import FAQ from "./main/faq";
import About from "./main/about";
function MainSection() {
    return (
        <div className="w-full flex-1 flex flex-col items-center justify-start gap-8 space-y-20">
            <HeroSection />
            <Services />
            <About />
            <FAQ />
        </div>
    );
}

export default MainSection;
