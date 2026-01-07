import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Sparkles, ChevronDown, Car, Shield, Clock, Star } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();

  const handleWhatsApp = () => {
    window.open("https://wa.me/919080015740?text=Hello! I'm interested in your auto consulting services.", "_blank");
  };


  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-chrome-gradient opacity-30" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-chrome-gradient opacity-30" />

      {/* Floating Decorative Elements */}
      <div className="absolute top-1/4 left-20 w-2 h-2 bg-primary rounded-full animate-float opacity-60" />
      <div className="absolute top-1/3 right-32 w-3 h-3 bg-accent rounded-full animate-float opacity-40" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-secondary rounded-full animate-float opacity-50" style={{ animationDelay: "2s" }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full border border-primary/30 bg-muted/30 backdrop-blur-sm animate-fade-in">
            <Sparkles className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-accent uppercase tracking-[0.25em] text-xs font-montserrat font-semibold">
              {t("hero.badge")}
            </span>
            <Sparkles className="w-4 h-4 text-accent animate-pulse" />
          </div>

          {/* Main Title */}
          <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-4 animate-slide-up">
            <span className="block text-gradient-chrome">88 AUTO</span>
          </h1>
          
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-2 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <span className="text-foreground">Consulting</span>
          </h2>
          
          <div className="flex items-center justify-center gap-3 mb-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="h-px w-16 md:w-24 bg-chrome-gradient" />
            <span className="font-montserrat text-2xl md:text-3xl text-primary font-light">&</span>
            <div className="h-px w-16 md:w-24 bg-chrome-gradient" />
          </div>
          
          <h3 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <span className="text-gradient-gold">Car Parking</span>
          </h3>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in font-light leading-relaxed" style={{ animationDelay: "0.4s" }}>
            {t("hero.subtitle")}
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:scale-105">
              <Car className="w-4 h-4 text-primary" />
              <span className="text-sm font-montserrat text-foreground/80">100+ Vehicles</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:scale-105">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-montserrat text-foreground/80">100% Secure</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:scale-105">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm font-montserrat text-foreground/80">24x7 Service</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:scale-105">
              <Star className="w-4 h-4 text-primary" />
              <span className="text-sm font-montserrat text-foreground/80">3+ Years</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.6s" }}>
            <Button variant="hero" size="xl" onClick={handleWhatsApp} className="group text-lg px-8">
              <Phone className="mr-2 group-hover:animate-pulse" />
              {t("hero.contactNow")}
            </Button>
            <Button variant="outline" size="xl" asChild className="border-primary/40 hover:border-primary hover:bg-primary/10 text-lg px-8">
              <Link to="/services">
                {t("hero.ourServices")}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="flex flex-col items-center gap-2">
          <span className="text-muted-foreground text-xs uppercase tracking-widest font-montserrat"></span>
          <ChevronDown className="w-5 h-5 text-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
