import { Link } from "react-router-dom";
import { Phone, MapPin, Instagram, MessageCircle } from "lucide-react";
import logo from "@/assets/logo-new.png";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/919080015740?text=Hello! I'm interested in your services.",
      "_blank"
    );
  };

  return (
    <footer className="bg-card/80 border-t border-border/50 relative">
      {/* Chrome accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-chrome-gradient opacity-30" />

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Logo & About */}
          <div>
            <img src={logo} alt="88 Auto Consulting" className="h-16 w-auto mb-6" />
            <p className="text-muted-foreground mb-6 font-light leading-relaxed">
              {t("footer.about")}
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/hari_haran.b/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-muted/50 rounded-lg flex items-center justify-center 
                           hover:bg-secondary/20 hover:text-secondary transition-all duration-300 
                           border border-border/30"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* WhatsApp (Matching Style) */}
              <a
                href="https://wa.me/919080015740?text=Hello! I'm interested in your services."
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-muted/50 rounded-lg flex items-center justify-center 
                           hover:bg-secondary/20 hover:text-secondary transition-all duration-300 
                           border border-border/30"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-6">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-3">
              {[
                { to: "/", label: t("nav.home") },
                { to: "/services", label: t("nav.services") },
                { to: "/parking", label: t("nav.parking") },
                { to: "/about", label: t("nav.about") },
                { to: "/contact", label: t("nav.contact") },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground hover:text-primary transition-colors 
                               font-light inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-primary group-hover:w-3 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-6">
              {t("footer.services")}
            </h3>
            <ul className="space-y-3">
              <li className="text-muted-foreground font-light">{t("footer.autoConsulting")}</li>
              <li className="text-muted-foreground font-light">{t("footer.commercialVehicleSales")}</li>
              <li className="text-muted-foreground font-light">{t("footer.parkingRental")}</li>
              <li className="text-muted-foreground font-light">{t("footer.vehicleTypes")}</li>
              <li className="text-muted-foreground font-light">{t("footer.cctvSurveillance")}</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-6">
              {t("footer.contactUs")}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <span className="text-muted-foreground font-light">
                  {t("parking.address")}
                </span>
              </li>

              <li>
                <button
                  onClick={handleWhatsApp}
                  className="flex items-start gap-3 hover:text-primary transition-colors group"
                >
                  <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <div className="text-left">
                    <span className="text-muted-foreground font-light block group-hover:text-primary">
                      88HARI: +91 90800 15740
                    </span>
                    <span className="text-muted-foreground font-light block group-hover:text-primary">
                      Thambi Balu: +91 90800 08488
                    </span>
                  </div>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/30 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm font-light">
              {t("footer.copyright")}
            </p>
            <div className="flex items-center gap-2 text-muted-foreground text-sm font-light">
              <span className="w-2 h-2 bg-accent rounded-full" />
              Premium Auto Services
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
