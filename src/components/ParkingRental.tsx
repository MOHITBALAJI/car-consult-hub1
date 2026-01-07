import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import carImg from "@/assets/car.jpg";
import lorryImg from "@/assets/lorry.jpg";
import jeepImg from "@/assets/jeep.jpg";
import busImg from "@/assets/bus.jpg";
import dipperImg from "@/assets/dipper.jpg";
import borewellImg from "@/assets/borewell.jpg";
import BookingForm from "@/components/BookingForm";
import GoogleMap from "@/components/GoogleMap";
import { useLanguage } from "@/contexts/LanguageContext";

interface ParkingRentalProps {
  showFeatures?: boolean;
}

const ParkingRental = ({ showFeatures = true }: ParkingRentalProps) => {
  const { t } = useLanguage();

  const vehicles = [
    { name: t("parking.car"), image: carImg, price: 800 },
    { name: t("parking.lorry"), image: lorryImg, price: 800 },
    { name: t("parking.van"), image: jeepImg, price: 800 },
    { name: t("parking.bus"), image: busImg, price: 800 },
    { name: t("parking.dipper"), image: dipperImg, price: 800 },
    { name: t("parking.borewell"), image: borewellImg, price: 800 },
  ];

  const handleEnquiry = (vehicleName: string) => {
    window.open(
      `https://wa.me/919080015740?text=Hello! I'm interested in parking space for my ${vehicleName}. Please share the details.`,
      "_blank"
    );
  };

  return (
    <section id="parking" className="py-24 bg-muted/20 relative">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-chrome-gradient opacity-20" />
      
      <div className="container mx-auto px-4">
        {/* Section Header - Only show on home page */}
        {showFeatures && (
          <div className="text-center mb-16">
            <span className="text-accent uppercase tracking-[0.2em] text-xs font-montserrat font-medium">
              {t("parking.badge")}
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-6">
              {t("parking.title")} <span className="text-gradient-chrome">{t("parking.titleHighlight")}</span>
            </h2>
            <div className="w-20 h-px bg-chrome-gradient mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto font-light">
              {t("parking.subtitle")}
            </p>
          </div>
        )}

        {/* Vehicles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {vehicles.map((vehicle, index) => (
            <div
              key={index}
              className="group chrome-border rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-chrome"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute top-4 right-4 bg-gold-gradient text-background px-4 py-2 rounded-lg font-bold text-sm shadow-lg">
                  ₹{vehicle.price}{t("parking.perDay")}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 bg-card/80">
                <h3 className="font-playfair text-xl font-semibold mb-4">{vehicle.name}</h3>
                <Button
                  variant="hero"
                  className="w-full"
                  onClick={() => handleEnquiry(vehicle.name)}
                >
                  {t("parking.bookNow")}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Form & Map Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          <BookingForm />
          <div className="space-y-6">
            <GoogleMap />
            <div className="chrome-border rounded-xl p-6 bg-card/50">
              <h4 className="font-playfair text-lg font-semibold mb-3 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-accent" />
                {t("parking.location")}
              </h4>
              <p className="text-muted-foreground font-light">
                {t("parking.address")}
              </p>
              <div className="mt-4 pt-4 border-t border-border/30">
                <p className="text-muted-foreground font-light">
                  <span className="text-accent font-medium">88HARI:</span> 90800 15740
                </p>
                <p className="text-muted-foreground font-light">
                  <span className="text-accent font-medium">Thambi Balu:</span> 90800 08488
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParkingRental;