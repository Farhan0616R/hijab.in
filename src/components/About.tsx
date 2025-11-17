export const About = () => {
  return (
    <section className="py-20 px-4 md:py-32 pattern-texture">
      <div className="container mx-auto max-w-5xl">
        <div className="fade-in-up text-center">
          <h2 id="about" className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl text-primary scroll-mt-20">
            Celebrating Modest Fashion
          </h2>
          <div className="mx-auto h-1 w-24 bg-accent mb-8 rounded-full" />
          
          <p className="mb-6 text-lg leading-relaxed text-foreground/80 md:text-xl">
            At <span className="font-semibold text-primary">Bushra Hijab's & co</span>, we believe that true elegance lies in the harmony 
            of modesty and style. Each piece in our collection is thoughtfully crafted to 
            celebrate the beauty of modest fashion while empowering women to express their 
            authentic selves.
          </p>
          
          <p className="mb-8 text-lg leading-relaxed text-foreground/80 md:text-xl">
            Our premium Hijabs and Abayas are made from the finest materials, designed with 
            meticulous attention to detail, and inspired by the timeless grace of women who 
            choose modesty as their strength.
          </p>

          <div className="rounded-lg bg-card p-8 shadow-md border border-border/50">
            <p className="italic text-xl text-muted-foreground font-serif leading-relaxed">
              "Fashion is not just about what you wear—it's about how you carry your values, 
              your dignity, and your grace. We're here to celebrate that journey with you."
            </p>
            <p className="mt-4 text-sm font-medium text-primary">
              — Bushra, Founder
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
