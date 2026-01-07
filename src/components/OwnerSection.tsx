import { Phone, MessageCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import ownerImage from "@/assets/owner.png";

const OwnerSection = () => {
  const { t } = useLanguage();

  const handleWhatsApp = () => {
    window.open("https://wa.me/919080015740?text=Hello! I'm interested in your auto consulting services.", "_blank");
  };

  const handleCall = () => {
    window.location.href = "tel:+919080015740";
  };

  return (
    <section className="py-24 bg-dark-gradient relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-accent uppercase tracking-[0.2em] text-xs font-montserrat font-medium">
            Meet The Owner
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-6">
            Get In <span className="text-gradient-chrome">Touch</span>
          </h2>
          <div className="w-20 h-px bg-chrome-gradient mx-auto" />
        </div>

        {/* Owner Card */}
        <div className="max-w-4xl mx-auto">
          <div className="chrome-border rounded-2xl p-8 md:p-12 bg-card/50 shadow-luxury">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Owner Image */}
              <div className="relative">
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden chrome-border p-1">
                  <img
                    src={ownerImage}
                    alt="Owner - 88 Auto Consulting"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                {/* Decorative ring */}
                <div className="absolute -inset-3 rounded-full border border-primary/20 animate-pulse" />
              </div>

              {/* Owner Info */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-2">
                  88HARI
                </h3>
                <p className="text-accent font-montserrat uppercase tracking-widest text-sm mb-6">
                  Owner & Founder
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-center md:justify-start gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="font-light">
                      Paramathivelur, Tamil Nadu
                    </span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start gap-3 text-muted-foreground">
                    <Phone className="w-5 h-5 text-primary" />
                    <a href="tel:+919080015740" className="font-light hover:text-primary transition-colors">
                      +91 90800 15740
                    </a>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Button variant="hero" size="lg" onClick={handleCall} className="gap-2">
                    <Phone className="w-5 h-5" />
                    Call Now
                  </Button>
                  <Button variant="whatsapp" size="lg" onClick={handleWhatsApp} className="gap-2">
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OwnerSection;
