/* ============================================================
   Home — Fogo Gaucho Brazilian Steakhouse
   Design: Ember & Velvet — cinematic darkness, golden warmth
   Sections: Hero → About → Menu → Gallery → Reviews → Reservation → Order → Location → Footer
   ============================================================ */
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import ReservationSection from "@/components/ReservationSection";
import OrderSection from "@/components/OrderSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";
import RodizioExperienceBanner from "@/components/RodizioExperienceBanner";
import SpecialsSection from "@/components/SpecialsSection";
import FeastClubModal from "@/components/FeastClubModal";
import BranchesContactSection from "@/components/BranchesContactSection";
import EnhancedChatBot from "@/components/EnhancedChatBot";
import EnhancedWhatsAppButton from "@/components/EnhancedWhatsAppButton";
import CustomerReviews from "@/components/CustomerReviews";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "oklch(0.10 0.015 45)" }}>
      <FeastClubModal />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <RodizioExperienceBanner />
      <SectionDivider />
      <SpecialsSection />
      <SectionDivider />
      <MenuSection />
      <SectionDivider />
      <GallerySection />
      <SectionDivider />
      <ReviewsSection />
      <SectionDivider />
      <CustomerReviews />
      <SectionDivider />
      <ReservationSection />
      <SectionDivider />
      <OrderSection />
      <SectionDivider />
      <LocationSection />
      <SectionDivider />
      <BranchesContactSection />
      <SectionDivider />
      <Footer />
      <EnhancedWhatsAppButton />
      <EnhancedChatBot />
    </div>
  );
}
