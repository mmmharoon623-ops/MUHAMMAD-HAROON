import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Experience from "./components/Experience";
import Research from "./components/Research";
import About from "./components/About";
import PracticeAreas from "./components/PracticeAreas";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
    return (
        <div className="bg-off-white text-charcoal font-display antialiased overflow-x-hidden min-h-screen pt-16">
            <Navbar />
            <Hero />
            <Stats />
            <Experience />
            <Research />
            <About />
            <PracticeAreas />
            <Testimonials />
            <Contact />
            <Footer />
        </div>
    );
}

export default App;
