import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustBanner from "@/components/TrustBanner";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import HomeBlogs from "@/components/HomeBlogs";
import Places from "@/components/Places"; // ✅ FIXED (Capital P)
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <TrustBanner />
      <ServicesSection />
      <GallerySection />
      <HomeBlogs />
      <Places />
      <Footer />
    </div>
  );
};

export default Index;