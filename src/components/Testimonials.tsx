import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Business Owner",
    content: "Excellent service! They helped me with all the documentation for my commercial vehicles. Very professional and reliable.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Car Owner",
    content: "The parking facility is top-notch with great security. I've been using their services for 2 years now. Highly recommended!",
    rating: 5,
  },
  {
    name: "Mohammed Ali",
    role: "Fleet Manager",
    content: "Best consulting service in the city. They helped us manage our entire fleet of 15 vehicles. Great rates and support.",
    rating: 5,
  },
];

const Testimonials = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-dark-gradient relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-accent uppercase tracking-[0.2em] text-xs font-montserrat font-medium">
            {t("testimonials.badge")}
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-6">
            {t("testimonials.title")} <span className="text-gradient-chrome">{t("testimonials.titleHighlight")}</span>
          </h2>
          <div className="w-20 h-px bg-chrome-gradient mx-auto" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="chrome-border rounded-xl p-8 bg-card/50 hover:shadow-chrome transition-all duration-500 group relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20 group-hover:text-primary/40 transition-colors" />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-8 font-light leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="pt-6 border-t border-border/30">
                <div className="font-playfair text-lg font-semibold text-foreground">{testimonial.name}</div>
                <div className="text-accent text-sm font-montserrat">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;