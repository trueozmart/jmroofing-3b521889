import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import HowWeWork from "@/components/HowWeWork";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SeoLinks from "@/components/SeoLinks";
import MobileCallBar from "@/components/MobileCallBar";

import LocalMap from "@/components/LocalMap";
const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <Services />
        <HowWeWork />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <LocalMap />
      <SeoLinks />
      <Footer />
      <MobileCallBar />
    </div>
  );
};

export default Index;
