import { useState } from "react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";
import { WaitlistDialog } from "./WaitlistDialog";

export const Hero = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <section className="relative h-screen w-full overflow-hidden">
        {/* Hero Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/50 to-charcoal/70" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex h-full items-center justify-center px-4 text-center">
          <div className="max-w-4xl fade-in-up">
            <h1 className="mb-6 text-5xl font-bold text-cream md:text-7xl lg:text-8xl">
              Grace in Every Fold
            </h1>
            <p className="mb-4 text-xl text-cream/90 md:text-2xl font-light">
              Our exclusive Hijab & Abaya collection is launching soon
            </p>
            <p className="mb-8 text-lg text-cream/80 font-light">
              Experience the perfect blend of modesty, elegance, and confidence
            </p>
            <Button 
              size="lg" 
              onClick={() => setIsDialogOpen(true)}
              className="bg-cream text-charcoal hover:bg-beige text-lg px-8 py-6 rounded-sm font-medium transition-all hover:scale-105"
            >
              Join the Waitlist
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="h-12 w-8 rounded-full border-2 border-cream/50 flex items-start justify-center p-2">
            <div className="h-2 w-2 rounded-full bg-cream/70" />
          </div>
        </div>
      </section>

      <WaitlistDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  );
};
