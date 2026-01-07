import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Heart, Users, Cake, Gift, Music, Star } from "lucide-react";
import cozyCorner from "@/assets/cozy-corner.jpg";
import coupleCafe from "@/assets/couple-cafe.jpg";

const occasions = [
  {
    icon: Heart,
    title: "Anniversaries",
    description: "Celebrate your love story in our romantic corners. We'll make it unforgettable.",
  },
  {
    icon: Cake,
    title: "Birthdays",
    description: "Small, intimate birthday celebrations with personalized touches.",
  },
  {
    icon: Users,
    title: "Friend Reunions",
    description: "Catch up with old friends over great food in a cozy setting.",
  },
  {
    icon: Gift,
    title: "Proposals",
    description: "Pop the question in a setting that says 'forever'. We'll help you plan it.",
  },
];

const features = [
  {
    icon: Star,
    title: "Personalized Setup",
    description: "Custom decorations, table arrangements, and special touches for your occasion.",
  },
  {
    icon: Music,
    title: "Curated Ambience",
    description: "Soft music, perfect lighting, and the coziest corners reserved just for you.",
  },
  {
    icon: Heart,
    title: "Budget-Friendly Packages",
    description: "Celebrate big without spending big. Our packages start from just ₹1,499.",
  },
];

const packages = [
  {
    name: "Intimate Duo",
    price: "₹1,499",
    description: "Perfect for couples",
    includes: [
      "Reserved corner table",
      "Rose petals & candles",
      "2 main courses",
      "1 shared dessert",
      "2 beverages",
      "Polaroid photo",
    ],
  },
  {
    name: "Small Celebration",
    price: "₹3,999",
    description: "For 4-6 guests",
    includes: [
      "Private section booking",
      "Basic decorations",
      "Appetizer platter",
      "Main course for all",
      "Dessert for all",
      "Beverages for all",
    ],
    popular: true,
  },
  {
    name: "Grand Gathering",
    price: "₹6,999",
    description: "For 8-12 guests",
    includes: [
      "Exclusive area booking",
      "Full decoration setup",
      "Welcome drinks",
      "Multiple appetizers",
      "Main course buffet",
      "Dessert spread",
    ],
  },
];

const Gatherings = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={cozyCorner}
              alt="Cozy gathering space"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-espresso/70" />
          </div>
          <div className="relative z-10 container-romantic text-center text-cream">
            <p className="text-rose font-medium text-sm tracking-[0.2em] uppercase mb-4">
              Small Gatherings
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
              Celebrate Life's
              <br />
              <span className="italic">Beautiful Moments</span>
            </h1>
            <p className="text-cream/80 max-w-xl mx-auto mb-10">
              Intimate celebrations deserve intimate spaces. Let us create the
              perfect setting for your special occasion.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Plan Your Gathering</Link>
            </Button>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section-padding bg-gradient-romantic">
          <div className="container-romantic">
            <div className="text-center mb-16">
              <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4">
                Why M & M EATS?
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                The Perfect Venue for <span className="italic text-wine">Your Celebration</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="card-romantic p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-light mb-6">
                    <feature.icon className="w-7 h-7 text-wine" />
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Occasions */}
        <section className="section-padding bg-background">
          <div className="container-romantic">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4">
                  Perfect For
                </p>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8">
                  Every Occasion <span className="italic text-wine">Deserves Magic</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {occasions.map((occasion, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-rose-light flex items-center justify-center">
                        <occasion.icon className="w-5 h-5 text-wine" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg text-foreground mb-1">
                          {occasion.title}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {occasion.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <img
                  src={coupleCafe}
                  alt="Couple celebrating"
                  className="w-full rounded-2xl shadow-elevated"
                />
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-rose-light rounded-full -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Packages */}
        <section className="section-padding bg-cream">
          <div className="container-romantic">
            <div className="text-center mb-16">
              <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4">
                Our Packages
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                Celebrations Made <span className="italic text-wine">Simple</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Choose a package or let us customize one just for you. Every celebration
                is unique, and so is our approach.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <div
                  key={index}
                  className={`card-romantic p-8 relative ${
                    pkg.popular ? "ring-2 ring-wine" : ""
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-wine text-cream text-xs font-medium rounded-full">
                      Most Popular
                    </div>
                  )}
                  <div className="text-center mb-6">
                    <h3 className="font-serif text-2xl text-foreground mb-2">
                      {pkg.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {pkg.description}
                    </p>
                    <p className="font-serif text-3xl text-wine">{pkg.price}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {pkg.includes.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-wine" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={pkg.popular ? "romantic" : "romantic-outline"}
                    className="w-full"
                    asChild
                  >
                    <Link to="/contact">Book This Package</Link>
                  </Button>
                </div>
              ))}
            </div>

            <p className="text-center text-muted-foreground mt-12 text-sm">
              * Custom packages available. Contact us for special requirements.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-espresso text-cream text-center">
          <div className="container-romantic">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              Ready to Create <span className="italic text-rose">Memories?</span>
            </h2>
            <p className="text-cream/70 max-w-md mx-auto mb-8">
              Get in touch with us to discuss your celebration. We'd love to be part
              of your special moment.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Contact Us Now</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Gatherings;
