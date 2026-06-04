import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import ChefsSpecial from "@/components/ChefsSpecial";
import OffersSection from "@/components/OffersSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ReservationSection from "@/components/ReservationSection";
import InstagramSection from "@/components/InstagramSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import FloatingActions from "@/components/FloatingActions";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#D4AF37] focus:text-[#121212] focus:font-bold focus:rounded-lg"
      >
        Skip to main content
      </a>

      <Navbar />
      <CartDrawer />
      <FloatingActions />

      <main id="main-content">
        <Hero />
        <MenuSection />
        <ChefsSpecial />
        <OffersSection />
        <AboutSection />
        <GallerySection />
        <TestimonialsSection />
        <ReservationSection />
        <InstagramSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
