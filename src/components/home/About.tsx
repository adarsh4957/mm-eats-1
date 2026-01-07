import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import coffeeImage from "@/assets/coffee-heart.jpg";
import cozyCorner from "@/assets/cozy-corner.jpg";

const About = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-romantic">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src={cozyCorner}
                alt="Cozy café corner"
                className="w-full rounded-2xl shadow-elevated"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 md:w-64 md:h-64 z-20">
              <img
                src={coffeeImage}
                alt="Heart latte art"
                className="w-full h-full object-cover rounded-xl shadow-card border-4 border-background"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-rose-light rounded-full -z-10" />
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 leading-tight">
              More Than Just
              <br />
              <span className="italic text-wine">a Café</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                M & M EATS was born from a simple dream: to create a space where
                every meal becomes a memory. We believe that the best flavors
                come from the heart, and that's exactly what we pour into every
                dish we serve.
              </p>
              <p>
                Whether you're here for a quiet coffee, a romantic dinner, or
                celebrating life's little victories, our doors are always open
                to make your moments sweeter.
              </p>
            </div>
            <Button variant="romantic-outline" size="lg" asChild>
              <Link to="/our-story" className="group">
                Read Our Full Story
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
