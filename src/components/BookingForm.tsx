import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, Car, Phone, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

const BookingForm = () => {
  const { t } = useLanguage();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();

  const vehicleTypes = [
    { value: "car", label: t("parking.car") },
    { value: "lorry", label: t("parking.lorry") },
    { value: "van", label: t("parking.van") },
    { value: "bus", label: t("parking.bus") },
    { value: "dipper", label: t("parking.dipper") },
    { value: "borewell", label: t("parking.borewell") },
  ];

  const handleBooking = () => {
    if (!name || !phone || !vehicleType || !startDate) return;

    const selectedVehicle = vehicleTypes.find(
      (v) => v.value === vehicleType
    );

    const message = `Hello! I want to book parking:

👤 Name: ${name}
📞 Phone: ${phone}
🚗 Vehicle: ${selectedVehicle?.label || vehicleType}
📅 Start Date: ${format(startDate, "PPP")}${
      endDate ? `\n📅 End Date: ${format(endDate, "PPP")}` : ""
    }

Please confirm the booking.`;

    window.open(
      `https://wa.me/919080015740?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="chrome-border rounded-xl p-6 md:p-8 shadow-luxury bg-card/50">
      <h3 className="font-playfair text-2xl font-bold mb-6 text-center">
        {t("booking.title")}
      </h3>

      <div className="grid gap-5">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name">{t("booking.name")}</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="name"
              placeholder={t("booking.name")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone">{t("booking.phone")}</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="phone"
              placeholder={t("booking.phone")}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Vehicle Type */}
        <div className="space-y-2">
          <Label>{t("booking.vehicle")}</Label>
          <Select value={vehicleType} onValueChange={setVehicleType}>
            <SelectTrigger>
              <Car className="h-4 w-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder={t("booking.selectVehicle")} />
            </SelectTrigger>
            <SelectContent>
              {vehicleTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Start Date */}
        <div className="space-y-2">
          <Label>{t("booking.startDate")}</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !startDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate
                  ? format(startDate, "PPP")
                  : t("booking.pickDate")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={setStartDate}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* End Date */}
        <div className="space-y-2">
          <Label>
            {t("booking.endDate")} <span className="text-muted-foreground">(Optional)</span>
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !endDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {endDate
                  ? format(endDate, "PPP")
                  : t("booking.pickDate")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={endDate}
                onSelect={setEndDate}
                disabled={(date) => date < (startDate || new Date())}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Price */}
        <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-4 text-center">
          <span className="text-accent font-semibold">
            ₹800{t("parking.perDay")}
          </span>
          <span className="text-muted-foreground"> for all vehicles</span>
        </div>

        {/* Submit */}
        <Button
          variant="hero"
          size="lg"
          className="w-full"
          onClick={handleBooking}
          disabled={!name || !phone || !vehicleType || !startDate}
        >
          {t("booking.submit")}
        </Button>
      </div>
    </div>
  );
};

export default BookingForm;
