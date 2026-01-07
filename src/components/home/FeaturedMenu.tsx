import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";
import pastaImage from "@/assets/pasta.jpg";
import burgerImage from "@/assets/food-burger.jpg";
import dessertImage from "@/assets/dessert.jpg";
import coffeeImage from "@/assets/coffee-heart.jpg";

const featuredItems = [
  {
    name: "Kashmiri Aloo Dum",
    price: "₹249",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "Regional Special",
  },
  {
    name: "Paneer Lababdar",
    price: "₹299",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Best Seller",
  },
   {
    name: "Paneer Tikka Masala",
    price: "₹299",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Chef’s Special",
  },
  {
    name: "Chilli Potato",
    price: "₹199",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Crowd Favorite",
  },
];

const FeaturedMenu = () => {
  return (
    <section className="section-padding bg-cream">
      <div className="container-romantic">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4">
            Our Menu
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Crafted with <span className="italic text-wine">Love</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From comfort classics to romantic specials, every dish tells a story
            of passion and flavor.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {featuredItems.map((item, index) => (
            <div
              key={index}
              className="card-romantic overflow-hidden group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {item.badge && (
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-wine text-cream text-xs font-medium rounded-full">
                    <Heart size={12} className="fill-current" />
                    {item.badge}
                  </div>
                )}
                <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/20 transition-colors duration-500" />
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-wine text-xs font-medium tracking-wide uppercase mb-1">
                  {item.category}
                </p>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg text-foreground">
                    {item.name}
                  </h3>
                  <span className="text-wine font-semibold">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="romantic" size="lg" asChild>
            <Link to="/menu" className="group">
              Explore Full Menu
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;
