import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Target, Eye, Award, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutPage = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 pb-12 bg-gradient-dark">
        <div className="container mx-auto px-4 text-center">
          <span className="text-primary uppercase tracking-wider text-sm font-medium">{t("about.badge")}</span>
          <h1 className="font-oswald text-5xl md:text-6xl font-bold uppercase mt-4 mb-6">
            {t("about.title")} <span className="text-gradient-primary">{t("about.titleHighlight")}</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t("about.subtitle")}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary uppercase tracking-wider text-sm font-medium">{t("about.storyBadge")}</span>
              <h2 className="font-oswald text-4xl font-bold uppercase mt-4 mb-6">
                {t("about.storyTitle")} <span className="text-gradient-primary">{t("about.storyHighlight")}</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {t("about.story1")}
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {t("about.story2")}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t("about.story3")}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-xl p-8 text-center">
                <div className="font-oswald text-5xl font-bold text-primary mb-2">3+</div>
                <div className="text-muted-foreground uppercase text-sm tracking-wider">{t("about.yearsExp")}</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-8 text-center">
                <div className="font-oswald text-5xl font-bold text-primary mb-2">100+</div>
                <div className="text-muted-foreground uppercase text-sm tracking-wider">{t("about.happyClients")}</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-8 text-center">
                <div className="font-oswald text-5xl font-bold text-primary mb-2">70+</div>
                <div className="text-muted-foreground uppercase text-sm tracking-wider">{t("about.vehiclesConsulted")}</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-8 text-center">
                <div className="font-oswald text-5xl font-bold text-primary mb-2">100%</div>
                <div className="text-muted-foreground uppercase text-sm tracking-wider">{t("about.satisfaction")}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-xl p-10 shadow-card">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-oswald text-2xl font-semibold uppercase mb-4">{t("about.missionTitle")}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("about.missionDesc")}
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-10 shadow-card">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-oswald text-2xl font-semibold uppercase mb-4">{t("about.visionTitle")}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("about.visionDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary uppercase tracking-wider text-sm font-medium">{t("about.valuesBadge")}</span>
            <h2 className="font-oswald text-4xl font-bold uppercase mt-4">
              {t("about.valuesTitle")} <span className="text-gradient-primary">{t("about.valuesHighlight")}</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-oswald text-xl font-semibold uppercase mb-4">{t("about.integrity")}</h3>
              <p className="text-muted-foreground">
                {t("about.integrityDesc")}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-oswald text-xl font-semibold uppercase mb-4">{t("about.customerFirst")}</h3>
              <p className="text-muted-foreground">
                {t("about.customerFirstDesc")}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-oswald text-xl font-semibold uppercase mb-4">{t("about.excellence")}</h3>
              <p className="text-muted-foreground">
                {t("about.excellenceDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default AboutPage;
