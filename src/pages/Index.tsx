import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustBanner from "@/components/TrustBanner";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";
import Places from "@/components/places";
import HomeBlogs from "@/components/HomeBlogs";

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
