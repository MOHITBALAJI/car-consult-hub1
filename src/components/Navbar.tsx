import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-new.png";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLogoOverlay, setShowLogoOverlay] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-hide logo overlay after 3 seconds
  useEffect(() => {
    if (showLogoOverlay) {
      const timer = setTimeout(() => {
        setShowLogoOverlay(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showLogoOverlay]);

  const navLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.services"), path: "/services" },
    { name: t("nav.parking"), path: "/parking" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  const handleWhatsApp = () => {
    window.open("https://wa.me/919080015740?text=Hello! I'm interested in your auto consulting services.", "_blank");
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowLogoOverlay(true);
  };

  return (
    <>
      {/* Logo Overlay - Shows for 3 seconds when clicked */}
      {showLogoOverlay && (
        <div 
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center animate-fade-in cursor-pointer"
          onClick={() => setShowLogoOverlay(false)}
        >
          <div className="text-center animate-scale-in">
            <img 
              src={logo} 
              alt="88 Auto Consulting" 
              className="w-64 md:w-80 lg:w-96 h-auto mx-auto drop-shadow-[0_0_60px_rgba(192,192,192,0.4)] animate-float" 
            />
            <p className="mt-6 text-muted-foreground text-sm animate-fade-in" style={{ animationDelay: "0.3s" }}>
              Tap anywhere to close
            </p>
          </div>
        </div>
      )}

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "glass-effect border-b border-border/50 shadow-luxury" 
          : "bg-background/80 backdrop-blur-sm"
      }`}>
        {/* Chrome accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-chrome-gradient opacity-20" />
        
        <div className="container mx-auto px-4">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-between h-20">
            {/* Logo */}
            <button onClick={handleLogoClick} className="flex items-center gap-3 group cursor-pointer">
              <img 
                src={logo} 
                alt="88 Auto Consulting" 
                className="h-12 w-auto transition-transform duration-300 group-hover:scale-110" 
              />
            </button>

            {/* Desktop Nav Links */}
            <div className="flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-montserrat text-sm uppercase tracking-[0.15em] transition-all duration-300 relative group ${
                    location.pathname === link.path 
                      ? "text-primary" 
                      : "text-foreground/80 hover:text-foreground"
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-px bg-chrome-gradient transition-all duration-300 ${
                    location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
                  }`} />
                </Link>
              ))}
            </div>

            {/* CTA Button & Language Toggle */}
            <div className="flex items-center gap-4">
              <LanguageToggle />
              <Button variant="hero" size="lg" onClick={handleWhatsApp}>
                {t("nav.getQuote")}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation - Horizontal bar at top */}
          <div className="lg:hidden">
            {/* Top row with logo and menu */}
            <div className="flex items-center justify-between h-16">
              <button onClick={handleLogoClick} className="flex items-center group cursor-pointer">
                <img 
                  src={logo} 
                  alt="88 Auto Consulting" 
                  className="h-10 w-auto transition-transform duration-300 group-hover:scale-110" 
                />
              </button>
              
              <div className="flex items-center gap-2">
                <LanguageToggle />
                <button
                  className="text-foreground p-2 hover:bg-muted/50 rounded-lg transition-colors"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>

            {/* Mobile Horizontal Nav Links - Always visible */}
            <div className="flex items-center gap-1 pb-2 overflow-x-auto scrollbar-hide -mx-4 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-montserrat text-xs uppercase tracking-wider py-2 px-3 rounded-full whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                    location.pathname === link.path 
                      ? "text-primary-foreground bg-primary" 
                      : "text-foreground/70 bg-muted/40 hover:bg-muted/60"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
              <div className="py-4 border-t border-border/50 animate-fade-in">
                <div className="flex flex-col gap-3">
                  <Button variant="hero" size="lg" onClick={handleWhatsApp} className="w-full">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp
                  </Button>
                  <Button variant="outline" size="lg" onClick={() => window.open("tel:+919080015740")} className="w-full border-primary/30">
                    <Phone className="mr-2 h-4 w-4" />
                    {t("nav.getQuote")}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
