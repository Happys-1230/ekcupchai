import CallToAction from "../components/CallToAction";
import Features from "../components/Features";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Navbar from "../components/Navbar";
import Publish from "../components/Publish";
import Testimonial from "../components/Testimonial";


const Home = () => {
    return (
        <div>
            <Navbar />
            <Hero />
            <HowItWorks />
            <Features />
            <Publish />
            <Testimonial />
            <CallToAction />
            <Footer />
            


            
          
        </div>
    );
}

export default Home;