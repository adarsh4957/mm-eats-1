import { Heart, Wallet, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Heart,
    title: "Date-Friendly",
    description:
      "Intimate corners, soft lighting, and an ambience that whispers romance. Perfect for first dates or anniversaries.",
  },
  {
    icon: Wallet,
    title: "Budget-Friendly",
    description:
      "Great food doesn't have to break the bank. Enjoy quality meals at prices that make every visit special.",
  },
  {
    icon: Sparkles,
    title: "Authentic Taste",
    description:
      "Every dish is crafted with love using fresh ingredients. Taste the difference that passion makes.",
  },
];

const Highlights = () => {
  return (
    <section className="section-padding bg-gradient-romantic">
      <div className="container-romantic">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="card-romantic p-8 lg:p-10 text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-light mb-6 group-hover:scale-110 transition-transform duration-500">
                <item.icon className="w-7 h-7 text-wine" />
              </div>
              <h3 className="font-serif text-xl lg:text-2xl text-foreground mb-4">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
