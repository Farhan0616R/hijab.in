import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { WaitlistDialog } from "./WaitlistDialog";

export const LaunchCountdown = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Launch date: 30 days from now
  const launchDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 30);
    return date;
  }, []);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = launchDate.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [launchDate]);

  return (
    <>
      <section className="py-20 px-4 md:py-32 bg-gradient-to-br from-cream via-background to-blush/20">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="fade-in-up">
            <h2 className="mb-8 text-4xl font-bold md:text-5xl lg:text-6xl text-primary">
              We're Launching Soon
            </h2>
            <p className="mb-12 text-lg text-muted-foreground md:text-xl">
              Be the first to experience our exclusive collection
            </p>

            {/* Countdown Timer */}
            <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div
                  key={unit}
                  className="rounded-lg bg-card p-6 shadow-md hover-lift border border-border/50"
                >
                  <div className="text-4xl font-bold text-primary md:text-5xl lg:text-6xl">
                    {value.toString().padStart(2, "0")}
                  </div>
                  <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">
                    {unit}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <Button
                size="lg"
                onClick={() => setIsDialogOpen(true)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-sm font-medium"
              >
                Get Early Access
              </Button>
              <p className="text-sm text-muted-foreground">
                Join our waitlist and receive exclusive launch offers
              </p>
            </div>
          </div>
        </div>
      </section>

      <WaitlistDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  );
};