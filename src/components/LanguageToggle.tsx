import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLanguage(language === "en" ? "ta" : "en")}
      className="font-semibold text-sm px-3"
    >
      {language === "en" ? "தமிழ்" : "English"}
    </Button>
  );
};

export default LanguageToggle;
