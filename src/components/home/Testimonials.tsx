import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya & Rohit",
    text: "Our first date was at M & M EATS, and now it's our anniversary tradition. The ambience is just magical!",
    rating: 5,
  },
  {
    name: "Ananya Singh",
    text: "Finally, a café that understands students! Great food, amazing prices, and the coziest vibe in Gomti Nagar.",
    rating: 5,
  },
  {
    name: "The Sharma Family",
    text: "We celebrated mom's birthday here. The team made it so special. Thank you for the beautiful memories!",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-romantic">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4">
            Love Notes
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
            What Our Guests Say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-romantic p-8 relative">
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-rose-light" />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-gold fill-gold"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <p className="font-serif text-wine font-medium">
                — {testimonial.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
