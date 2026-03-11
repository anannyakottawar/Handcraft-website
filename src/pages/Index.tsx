import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import ProductShowcase from "@/components/ProductShowcase";
import ArtisanSpotlight from "@/components/ArtisanSpotlight";
import CraftingProcess from "@/components/CraftingProcess";
import CustomOrders from "@/components/CustomOrders";
import Sustainability from "@/components/Sustainability";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StorySection />
      <ProductShowcase />
      <ArtisanSpotlight />
      <CraftingProcess />
      <CustomOrders />
      <Sustainability />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
