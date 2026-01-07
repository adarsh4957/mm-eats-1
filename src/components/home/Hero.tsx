import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cafe.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Cozy romantic café interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/40 via-espresso/50 to-espresso/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-romantic text-center text-cream pt-20">
        <div className="max-w-3xl mx-auto stagger-children">
          {/* Tagline */}
          <p className="text-rose font-medium text-sm md:text-base tracking-[0.3em] uppercase mb-6">
            A cozy corner in Lucknow
          </p>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-tight mb-6">
            Where Moments
            <br />
            <span className="italic text-rose">Taste Better</span>
          </h1>

          {/* Subtitle */}
          <p className="text-cream/80 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            An intimate space for dates, peaceful evenings, and celebrations.
            Authentic flavors, budget-friendly prices, unforgettable memories.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" asChild>
              <Link to="/menu">View Our Menu</Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <Link to="/contact">Book a Table</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-cream/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-cream/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
