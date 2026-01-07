import { useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = "+919080015740";
  const displayNumber = "+91 90800 15740";

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}`, "_blank");
    setIsOpen(false);
  };

  const handleCall = () => {
    window.open(`tel:${phoneNumber}`, "_self");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Popup Options */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 mb-2 flex flex-col gap-3 animate-in slide-in-from-bottom-4 fade-in duration-200">
          {/* Call Option */}
          <button
            onClick={handleCall}
            className="flex items-center gap-3 bg-background border border-primary/30 rounded-full px-4 py-3 shadow-lg hover:bg-primary/10 transition-all duration-300 group"
          >
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <span className="text-foreground font-montserrat font-medium whitespace-nowrap pr-2">
              Call {displayNumber}
            </span>
          </button>

          {/* WhatsApp Option */}
          <button
            onClick={handleWhatsApp}
            className="flex items-center gap-3 bg-[#25D366] rounded-full px-4 py-3 shadow-lg hover:bg-[#20BD5A] transition-all duration-300 group"
          >
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-montserrat font-medium whitespace-nowrap pr-2">
              WhatsApp
            </span>
          </button>
        </div>
      )}

      {/* Main Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group ${
          isOpen
            ? "bg-muted-foreground rotate-90"
            : "bg-[#25D366] hover:bg-[#20BD5A] hover:scale-125 hover:-translate-y-1"
        }`}
        style={{ boxShadow: isOpen ? undefined : '0 0 20px rgba(37, 211, 102, 0.5)' }}
        aria-label={isOpen ? "Close contact options" : "Open contact options"}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-8 h-8 text-white fill-white group-hover:animate-bounce" />
        )}
      </button>
    </div>
  );
};

export default WhatsAppButton;
