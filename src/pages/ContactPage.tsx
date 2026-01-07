import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Clock, MessageCircle, Shield } from "lucide-react";
import ownerImg from "@/assets/owner.png";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactPage = () => {
  const { t } = useLanguage();

  const handleWhatsAppHari = () => {
    window.open(
      "https://wa.me/919080015740?text=Hello! I'm interested in your services. Please contact me.",
      "_blank"
    );
  };

  const handleWhatsAppBalu = () => {
    window.open(
      "https://wa.me/919080008488?text=Hello! I'm interested in your services. Please contact me.",
      "_blank"
    );
  };

  const handleCallHari = () => {
    window.location.href = "tel:+919080015740";
  };

  const handleCallBalu = () => {
    window.location.href = "tel:+919080008488";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-dark">
        <div className="container mx-auto px-4 text-center">
          <span className="text-primary uppercase tracking-wider text-sm font-medium">{t("contact.badge")}</span>
          <h1 className="font-oswald text-5xl md:text-6xl font-bold uppercase mt-4 mb-6">
            {t("contact.title")} <span className="text-gradient-primary">{t("contact.titleHighlight")}</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t("contact.subtitle")}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Owner Info */}
            <div>
              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={ownerImg}
                    alt="88HARI - Owner"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-oswald text-3xl font-bold uppercase mb-2">88HARI</h3>
                  <p className="text-primary font-medium mb-4">{t("contact.ownerRole")}</p>
                  <p className="text-muted-foreground mb-6">
                    {t("contact.ownerDesc")}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button variant="whatsapp" size="lg" onClick={handleWhatsAppHari} className="flex-1">
                      <MessageCircle className="mr-2" />
                      {t("contact.whatsapp")}
                    </Button>
                    <Button variant="outline" size="lg" onClick={handleCallHari} className="flex-1">
                      <Phone className="mr-2" />
                      {t("contact.callNow")}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div>
              <h2 className="font-oswald text-3xl font-bold uppercase mb-8">
                {t("contact.howToReach")} <span className="text-gradient-primary">{t("contact.reachHighlight")}</span>
              </h2>

              <div className="space-y-6 mb-10">
                {/*  Contact */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-oswald text-xl font-semibold uppercase mb-4 text-primary">{t("contact.primaryContact")}</h3>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleCallHari}
                      className="flex-1 flex items-center justify-center gap-3 bg-muted rounded-lg p-4 hover:bg-primary/20 transition-colors"
                    >
                      <Phone className="w-5 h-5 text-primary" />
                      <span>+91 90800 15740</span>
                    </button>
                    <button
                      onClick={handleWhatsAppHari}
                      className="flex-1 flex items-center justify-center gap-3 bg-[#25D366]/10 rounded-lg p-4 hover:bg-[#25D366]/20 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5 text-[#25D366]" />
                      <span className="text-[#25D366]">{t("contact.whatsapp")}</span>
                    </button>
                  </div>
                </div>

                {/* Thambi Balu Contact */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-oswald text-xl font-semibold uppercase mb-4 text-primary">Thambi Balu</h3>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleCallBalu}
                      className="flex-1 flex items-center justify-center gap-3 bg-muted rounded-lg p-4 hover:bg-primary/20 transition-colors"
                    >
                      <Phone className="w-5 h-5 text-primary" />
                      <span>+91 90800 08488</span>
                    </button>
                    <button
                      onClick={handleWhatsAppBalu}
                      className="flex-1 flex items-center justify-center gap-3 bg-[#25D366]/10 rounded-lg p-4 hover:bg-[#25D366]/20 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5 text-[#25D366]" />
                      <span className="text-[#25D366]">{t("contact.whatsapp")}</span>
                    </button>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4 bg-card border border-border rounded-xl p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-oswald text-lg font-semibold uppercase mb-1">{t("contact.location")}</h3>
                    <p className="text-muted-foreground">
                      {t("parking.address")}
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4 bg-card border border-border rounded-xl p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-oswald text-lg font-semibold uppercase mb-1">{t("contact.availability")}</h3>
                    <p className="text-muted-foreground">
                      <span className="text-primary font-semibold">{t("contact.available247")}</span><br />
                      {t("contact.parkingOpen")}
                    </p>
                  </div>
                </div>

                {/* CCTV */}
                <div className="flex items-start gap-4 bg-card border border-border rounded-xl p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-oswald text-lg font-semibold uppercase mb-1">{t("contact.security")}</h3>
                    <p className="text-muted-foreground">
                      {t("contact.cctvSurveillance")}<br />
                      {t("contact.vehiclesSafe")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Enquiry */}
              <div className="bg-primary/10 border border-primary/30 rounded-xl p-6">
                <h3 className="font-oswald text-xl font-semibold uppercase mb-4">{t("contact.quickEnquiry")}</h3>
                <p className="text-muted-foreground mb-4">
                  {t("contact.fastestResponse")}
                </p>
                <Button variant="hero" size="lg" onClick={handleWhatsAppHari} className="w-full">
                  <MessageCircle className="mr-2" />
                  {t("contact.chatWith")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ContactPage;
