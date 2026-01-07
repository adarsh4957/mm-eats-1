import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import coffeeHeart from "@/assets/coffee-heart.jpg";
import cozyCorner from "@/assets/cozy-corner.jpg";
import coupleCafe from "@/assets/couple-cafe.jpg";

const OurStory = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding bg-gradient-romantic">
          <div className="container-romantic">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4 animate-fade-up">
                Our Story
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 animate-fade-up leading-tight">
                A Love Letter to
                <br />
                <span className="italic text-wine">Good Food & Great Moments</span>
              </h1>
            </div>
          </div>
        </section>

        {/* Story Content */}
        <section className="section-padding bg-background">
          <div className="container-romantic">
            <div className="max-w-4xl mx-auto">
              {/* Opening */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                <div>
                  <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4">
                    The Beginning
                  </p>
                  <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6 leading-relaxed">
                    It started with a <span className="italic">simple question</span>
                  </h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      "Where can two people sit together, share a meal, and forget 
                      the world outside—without worrying about the bill?"
                    </p>
                    <p>
                      This wasn't just a question. It was a feeling. A longing for 
                      those simple, pure moments we all crave—a warm cup of coffee, 
                      a familiar dish, a corner that feels like home.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <img
                    src={coffeeHeart}
                    alt="Heart latte art"
                    className="w-full rounded-2xl shadow-elevated"
                  />
                  <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-rose-light rounded-full -z-10" />
                </div>
              </div>

              {/* The Dream */}
              <div className="text-center mb-24 py-16 px-8 bg-cream rounded-3xl">
                <p className="font-serif text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed max-w-2xl mx-auto italic">
                  "We didn't want to build just another café. 
                  <br className="hidden md:block" />
                  We wanted to build a <span className="text-wine">feeling</span>."
                </p>
              </div>

              {/* The Journey */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                <div className="order-2 md:order-1 relative">
                  <img
                    src={cozyCorner}
                    alt="Cozy café corner"
                    className="w-full rounded-2xl shadow-elevated"
                  />
                  <div className="absolute -top-4 -left-4 w-16 h-16 bg-gold-light rounded-full -z-10" />
                </div>
                <div className="order-1 md:order-2">
                  <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4">
                    The Heart
                  </p>
                  <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6 leading-relaxed">
                    Every corner tells a <span className="italic">story</span>
                  </h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      When we first walked into this space in Gomti Nagar, we knew. 
                      The way the light filtered through, the cozy nooks waiting to 
                      be filled with laughter—it whispered possibilities.
                    </p>
                    <p>
                      We filled it with warmth. Fairy lights that twinkle like stars. 
                      Cushions that invite you to stay a little longer. Tables spaced 
                      just right for whispered conversations and shared secrets.
                    </p>
                  </div>
                </div>
              </div>

              {/* The Food Philosophy */}
              <div className="mb-24">
                <div className="text-center mb-12">
                  <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4">
                    The Soul
                  </p>
                  <h2 className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed">
                    Food that feels like a <span className="italic">warm hug</span>
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="card-romantic p-8 text-center">
                    <span className="text-4xl mb-4 block">🍝</span>
                    <h3 className="font-serif text-lg text-foreground mb-2">Honest Ingredients</h3>
                    <p className="text-muted-foreground text-sm">
                      Fresh produce, real spices, no shortcuts. Just like home cooking should be.
                    </p>
                  </div>
                  <div className="card-romantic p-8 text-center">
                    <span className="text-4xl mb-4 block">💝</span>
                    <h3 className="font-serif text-lg text-foreground mb-2">Made with Love</h3>
                    <p className="text-muted-foreground text-sm">
                      Every dish is prepared with the same care we'd put into cooking for family.
                    </p>
                  </div>
                  <div className="card-romantic p-8 text-center">
                    <span className="text-4xl mb-4 block">✨</span>
                    <h3 className="font-serif text-lg text-foreground mb-2">Priced for Everyone</h3>
                    <p className="text-muted-foreground text-sm">
                      Great food shouldn't be a luxury. It's a right. And we protect it fiercely.
                    </p>
                  </div>
                </div>
              </div>

              {/* The Why */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                <div>
                  <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4">
                    The Why
                  </p>
                  <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6 leading-relaxed">
                    For the college student on a budget. For the couple stealing a quiet moment.
                  </h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      For the friends who haven't seen each other in months. For the 
                      parent celebrating a child's small victory. For the person who 
                      just needs a peaceful hour with a good book.
                    </p>
                    <p>
                      <strong className="text-wine">M & M EATS exists for you.</strong> For all the 
                      moments that deserve to taste better. For all the memories 
                      waiting to be made.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <img
                    src={coupleCafe}
                    alt="Couple enjoying at café"
                    className="w-full rounded-2xl shadow-elevated"
                  />
                  <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-rose-light rounded-full -z-10" />
                </div>
              </div>

              {/* Closing */}
              <div className="text-center py-16 bg-cream rounded-3xl">
                <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-6">
                  Our Promise
                </p>
                <p className="font-serif text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed max-w-2xl mx-auto">
                  Every time you walk through our doors, we promise to make you feel 
                  <span className="italic text-wine"> welcome, valued, and a little bit loved.</span>
                </p>
                <p className="mt-8 text-muted-foreground">
                  Because at M & M EATS, you're not just a customer.
                  <br />
                  <strong className="text-wine">You're family.</strong>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default OurStory;
