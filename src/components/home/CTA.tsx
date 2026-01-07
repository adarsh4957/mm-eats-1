import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import coupleCafe from "@/assets/couple-cafe.jpg";

const CTA = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={coupleCafe}
          alt="Couple enjoying at café"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-romantic text-center text-cream">
        <p className="text-rose font-medium text-sm tracking-[0.2em] uppercase mb-4">
          Make it Special
        </p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6 max-w-2xl mx-auto leading-tight">
          Planning Something <span className="italic">Intimate?</span>
        </h2>
        <p className="text-cream/80 max-w-xl mx-auto mb-10 leading-relaxed">
          From birthdays to anniversaries, let us help you create the perfect
          celebration. Cozy spaces, personalized touches, and memories that
          last forever.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="lg" asChild>
            <Link to="/contact">Plan Your Gathering</Link>
          </Button>
          <Button variant="hero-outline" size="lg" asChild>
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
