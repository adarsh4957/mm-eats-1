import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { X } from "lucide-react";

import coffeeHeart from "@assets/coffee-heart.jpg";

import foodFlat from "@/assets/food-1.jpg";
import burgerImage from "@/assets/food-burger.jpg";

import ambiance1 from "@/assets/ambiance-1.jpg";
import ambiance2 from "@/assets/ambiance-2.jpg";
import ambiance3 from "@/assets/ambiance-3.jpg";
import ambiance4 from "@/assets/ambiance-4.jpg";
import ambiance5 from "@/assets/ambiance-5.jpg";
import ambiance6 from "@/assets/ambiance-6.jpg";
import ambiance7 from "@/assets/ambiance-7.jpg";
import ambiance8 from "@/assets/ambiance-8.jpg";
import ambiance9 from "@/assets/ambiance-9.jpg";
import happy1 from "@/assets/moments-1.jpg";
import happy2 from "@/assets/moments-2.jpg";


const galleryImages = [
  { id: 1, src: ambiance1, alt: "Romantic café interior", category: "ambience" },
  { id: 2, src: ambiance2, alt: "Romantic café interior", category: "ambience" },
  { id: 3, src: ambiance3, alt: "Romantic café interior", category: "ambience" },
  { id: 4, src: ambiance4, alt: "Romantic café interior", category: "ambience" },
  { id: 5, src: ambiance5, alt: "Romantic café interior", category: "ambience" },
  { id: 6, src: ambiance6, alt: "Romantic café interior", category: "ambience" },
  { id: 7, src: ambiance7, alt: "Romantic café interior", category: "ambience" },
  { id: 8, src: ambiance8, alt: "Romantic café interior", category: "ambience" },
  { id: 9, src: ambiance8, alt: "Romantic café interior", category: "ambience" },
  { id: 10, src: ambiance9, alt: "Romantic café interior", category: "ambience" },

  { id: 11, src: coffeeHeart, alt: "Heart latte art", category: "beverages" },

  // { id: 12, src: coupleCafe, alt: "Couple enjoying dessert", category: "moments" },
  { id: 13, src: happy2, alt: "Enjoying Life", category: "moments" },
  { id: 14, src: happy1, alt: "Enjoying Life", category: "moments" },

  { id: 15, src: foodFlat, alt: "Food flat lay", category: "food" },
  { id: 16, src: burgerImage, alt: "Gourmet burger", category: "food" },
];

const categories = [
  { id: "all", name: "All" },
  { id: "ambience", name: "Ambience" },
  { id: "food", name: "Food" },
  { id: "beverages", name: "Beverages" },
  { id: "moments", name: "Happy Moments" },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding bg-gradient-romantic">
          <div className="container-romantic text-center">
            <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4 animate-fade-up">
              Gallery
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 animate-fade-up leading-tight">
              Glimpses of
              <br />
              <span className="italic text-wine">Magic & Moments</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto animate-fade-up">
              A visual journey through our cozy corners, delicious dishes, and the
              beautiful memories created at M & M EATS.
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-background border-b border-border">
          <div className="container-romantic">
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide justify-start md:justify-center">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeCategory === category.id
                      ? "bg-wine text-cream"
                      : "bg-cream text-foreground hover:bg-rose-light"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="section-padding bg-cream">
          <div className="container-romantic">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredImages.map((image, index) => (
                <div
                  key={image.id}
                  className={`relative overflow-hidden rounded-xl cursor-pointer group ${
                    index % 5 === 0 ? "sm:col-span-2 sm:row-span-2" : ""
                  }`}
                  onClick={() => setSelectedImage(image)}
                >
                  <div className={`${index % 5 === 0 ? "aspect-square" : "aspect-[4/3]"}`}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <p className="text-cream font-medium">{image.alt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-espresso/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-2 text-cream hover:text-rose transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-elevated animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;
