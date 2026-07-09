import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import ArtGallery from "@/components/art-gallery";
import Testimonials from "@/components/testimonials";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <ArtGallery />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
