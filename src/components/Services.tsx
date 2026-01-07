import { Car, FileText, Shield, Wrench, TrendingUp, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Car,
      title: t("services.autoConsulting"),
      description: t("services.autoConsultingDesc"),
      featured: true,
    },
    {
      icon: Truck,
      title: t("services.commercialVehicle"),
      description: t("services.commercialVehicleDesc"),
    },
    {
      icon: FileText,
      title: t("services.documentation"),
      description: t("services.documentationDesc"),
    },
    {
      icon: Shield,
      title: t("services.parking"),
      description: t("services.parkingDesc"),
    },
    {
      icon: TrendingUp,
      title: t("services.valuation"),
      description: t("services.valuationDesc"),
    },
    {
      icon: Wrench,
      title: t("services.maintenance"),
      description: t("services.maintenanceDesc"),
    },
  ];

  const handleWhatsApp = () => {
    window.open("https://wa.me/919080015740?text=Hello! I'm interested in your services.", "_blank");
  };

  return (
    <section id="services" className="py-24 bg-dark-gradient relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-accent/3 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-accent uppercase tracking-[0.2em] text-xs font-montserrat font-medium">
            {t("services.badge")}
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-6">
            {t("services.title")} <span className="text-gradient-chrome">{t("services.titleHighlight")}</span>
          </h2>
          <div className="w-20 h-px bg-chrome-gradient mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto font-light">
            {t("services.subtitle")}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group chrome-border rounded-xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-chrome ${
                service.featured ? "bg-secondary/10" : "bg-card/50"
              }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${
                service.featured 
                  ? "bg-secondary/20 group-hover:bg-secondary/30" 
                  : "bg-muted/50 group-hover:bg-primary/10"
              }`}>
                <service.icon className={`w-7 h-7 ${service.featured ? "text-secondary" : "text-primary"}`} />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-4 group-hover:text-gradient-chrome transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed font-light">{service.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button variant="hero" size="lg" onClick={handleWhatsApp}>
            {t("services.contactUs")}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;