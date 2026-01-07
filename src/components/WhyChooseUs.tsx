import { CheckCircle, Clock, Award, HeadphonesIcon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const WhyChooseUs = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: CheckCircle,
      title: t("why.experience"),
      description: t("why.experienceDesc"),
    },
    {
      icon: Clock,
      title: t("why.security"),
      description: t("why.securityDesc"),
    },
    {
      icon: Award,
      title: t("why.pricing"),
      description: t("why.pricingDesc"),
    },
    {
      icon: HeadphonesIcon,
      title: t("why.support"),
      description: t("why.supportDesc"),
    },
  ];

  return (
    <section className="py-24 bg-dark-gradient relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-px h-32 bg-chrome-gradient opacity-30 -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-px h-32 bg-chrome-gradient opacity-30 -translate-y-1/2" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-accent uppercase tracking-[0.2em] text-xs font-montserrat font-medium">
              {t("why.badge")}
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-6">
              {t("why.title")} <span className="text-gradient-chrome">{t("why.titleHighlight")}</span>
            </h2>
            <div className="w-20 h-px bg-chrome-gradient mb-6" />
            <p className="text-muted-foreground text-lg mb-10 font-light leading-relaxed">
              {t("why.subtitle")}
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="w-12 h-12 bg-muted/50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors border border-border/50">
                    <feature.icon className="w-5 h-5 text-primary group-hover:text-secondary transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm font-light">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Premium Stats Card */}
          <div className="chrome-border rounded-2xl p-10 shadow-luxury relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
            
            <div className="grid grid-cols-2 gap-6 relative z-10">
              <div className="text-center p-6 bg-muted/30 rounded-xl border border-border/30 hover:border-primary/30 transition-all duration-300">
                <div className="font-playfair text-4xl md:text-5xl font-bold text-gradient-chrome mb-2">100+</div>
                <div className="text-muted-foreground uppercase text-xs tracking-widest font-montserrat">{t("why.clients")}</div>
              </div>
              <div className="text-center p-6 bg-muted/30 rounded-xl border border-border/30 hover:border-primary/30 transition-all duration-300">
                <div className="font-playfair text-4xl md:text-5xl font-bold text-gradient-chrome mb-2">70+</div>
                <div className="text-muted-foreground uppercase text-xs tracking-widest font-montserrat">{t("why.vehicles")}</div>
              </div>
              <div className="text-center p-6 bg-muted/30 rounded-xl border border-border/30 hover:border-primary/30 transition-all duration-300">
                <div className="font-playfair text-4xl md:text-5xl font-bold text-gradient-chrome mb-2">3+</div>
                <div className="text-muted-foreground uppercase text-xs tracking-widest font-montserrat">{t("why.years")}</div>
              </div>
              <div className="text-center p-6 bg-secondary/10 rounded-xl border border-secondary/30 hover:border-secondary/50 transition-all duration-300">
                <div className="font-playfair text-4xl md:text-5xl font-bold text-gradient-gold mb-2">24/7</div>
                <div className="text-muted-foreground uppercase text-xs tracking-widest font-montserrat">{t("why.support")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;