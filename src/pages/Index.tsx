import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ProductPreview } from "@/components/ProductPreview";
import { LaunchCountdown } from "@/components/LaunchCountdown";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <ProductPreview />
      <LaunchCountdown />
      <Footer />
    </div>
  );
};

export default Index;
