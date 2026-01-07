import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ta";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.parking": "Parking Rental",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.getQuote": "Get Quote",

    // Hero
    "hero.badge": "Trusted Since 2022",
    "hero.title1": "Your Trusted",
    "hero.title2": "Auto Partner",
    "hero.subtitle": "Expert auto consulting services and secure parking solutions for all your vehicles. Cars, lorries, trucks, and heavy machinery — we've got you covered.",
    "hero.contactNow": "Contact Now",
    "hero.ourServices": "Our Services",
    "hero.happyClients": "Happy Clients",
    "hero.yearsExp": "Years Experience",
    "hero.satisfaction": "Satisfaction",
    "hero.feature.vehicles": "100+ Vehicles",
    "hero.feature.secure": "100% Secure",
    "hero.feature.service": "24/7 Service",
    "hero.feature.years": "3+ Years",

    // Services
    "services.badge": "What We Offer",
    "services.title": "Our",
    "services.titleHighlight": "Services",
    "services.subtitle": "From auto consulting to commercial vehicle sales and secure parking — we provide complete automotive solutions.",
    "services.autoConsulting": "Auto Consulting",
    "services.autoConsultingDesc": "Expert guidance on buying, selling, and evaluating vehicles. We help you make informed decisions.",
    "services.commercialVehicle": "Commercial Vehicle Sales",
    "services.commercialVehicleDesc": "Buy and sell commercial vehicles including lorries, vans, buses, and trucks at the best prices.",
    "services.documentation": "Documentation",
    "services.documentationDesc": "Complete assistance with RC transfer, insurance, permits, and all vehicle-related paperwork.",
    "services.parking": "24/7 Parking",
    "services.parkingDesc": "Secure parking with CCTV surveillance for all vehicles - Cars, Lorries, Vans, Buses. ₹800/month.",
    "services.valuation": "Market Valuation",
    "services.valuationDesc": "Accurate market value assessment for your vehicles based on current market trends.",
    "services.maintenance": "Maintenance Advisory",
    "services.maintenanceDesc": "Professional advice on vehicle maintenance, service schedules, and repair recommendations.",
    "services.contactUs": "Contact Us Now",

    // Parking
    "parking.badge": "24/7 Secure Parking",
    "parking.title": "Parking",
    "parking.titleHighlight": "Rental",
    "parking.subtitle": "Safe and secure parking with CCTV surveillance for all types of vehicles.",
    "parking.bookNow": "Book Now",
    "parking.perDay": "/month",
    "parking.location": "Location",
    "parking.address": "Mohanur Road, Namakkal Service Road, Near Poni Concrete, Namakkal",
    "parking.car": "Car",
    "parking.lorry": "Lorry",
    "parking.van": "Van/Jeep",
    "parking.bus": "Bus",
    "parking.dipper": "Dipper",
    "parking.borewell": "Borewell",

    // Parking Page Features
    "parkingPage.badge": "Secure Parking",
    "parkingPage.title": "Vehicle",
    "parkingPage.titleHighlight": "Parking Rental",
    "parkingPage.subtitle": "Safe and secure parking solutions for all types of vehicles. From cars to heavy machinery.",
    "parkingPage.security": "24/7 Security",
    "parkingPage.securityDesc": "Round-the-clock security personnel and surveillance systems.",
    "parkingPage.cctv": "CCTV Monitoring",
    "parkingPage.cctvDesc": "Complete CCTV coverage for maximum safety and peace of mind.",
    "parkingPage.flexible": "Flexible Timing",
    "parkingPage.flexibleDesc": "Access your vehicle anytime with our flexible parking hours.",
    "parkingPage.safe": "Safe Custody",
    "parkingPage.safeDesc": "Your vehicle is in safe hands with our secure key management.",

    // Booking
"booking.title": "Book Parking",
"booking.name": "Your Name",
"booking.phone": "Phone Number",
"booking.vehicle": "Vehicle Type",
"booking.selectVehicle": "Select vehicle type",
"booking.startDate": "Start Date",
"booking.endDate": "End Date",
"booking.pickDate": "Pick a date",
"booking.submit": "Book via WhatsApp",


    // Why Choose Us
    "why.badge": "Why 88 Auto",
    "why.title": "Why",
    "why.titleHighlight": "Choose Us",
    "why.subtitle": "We bring expertise, security, and trust to all our services. Here's what sets us apart.",
    "why.experience": "3+ Years Experience",
    "why.experienceDesc": "Proven track record in auto consulting and vehicle services.",
    "why.security": "24/7 Security",
    "why.securityDesc": "Round-the-clock CCTV surveillance and secure premises.",
    "why.pricing": "Transparent Pricing",
    "why.pricingDesc": "No hidden charges. Clear and competitive rates.",
    "why.support": "Expert Support",
    "why.supportDesc": "Professional guidance for all your vehicle needs.",
    "why.clients": "Clients Served",
    "why.vehicles": "Vehicles Consulted",
    "why.years": "Years Experience",

    // Testimonials
    "testimonials.badge": "Testimonials",
    "testimonials.title": "What Our",
    "testimonials.titleHighlight": "Clients Say",

    // Footer
    "footer.about": "Your trusted partner for auto consulting, parking solutions & commercial vehicle sales. Expert guidance for all your vehicle needs.",
    "footer.quickLinks": "Quick Links",
    "footer.services": "Services",
    "footer.contactUs": "Contact Us",
    "footer.autoConsulting": "Auto Consulting",
    "footer.commercialVehicleSales": "Commercial Vehicle Sales",
    "footer.parkingRental": "Parking Rental (24/7)",
    "footer.vehicleTypes": "Lorry / Van / Bus / Car",
    "footer.cctvSurveillance": "CCTV Surveillance",
    "footer.copyright": "© 2026  88 Auto Consulting & Car Parking. All rights reserved.",

    // Contact Page
    "contact.badge": "Get In Touch",
    "contact.title": "Contact",
    "contact.titleHighlight": "Us",
    "contact.subtitle": "Have questions? We're here to help! Reach out to us through any of the channels below.",
    "contact.ownerRole": "Owner & Lead Consultant",
    "contact.ownerDesc": "With years of experience in the automotive industry, I had helped hundreds of clients with vehicle consulting, sales, and secure parking solutions. His passion for cars and commitment to customer satisfaction drives everything we do.",
    "contact.whatsapp": "WhatsApp",
    "contact.callNow": "Call Now",
    "contact.howToReach": "How to",
    "contact.reachHighlight": "Reach Us",
    "contact.primaryContact": "88HARI",
    "contact.location": "Location",
    "contact.availability": "Availability",
    "contact.available247": "24/7 Available",
    "contact.parkingOpen": "Parking facility open round the clock",
    "contact.security": "Security",
    "contact.cctvSurveillance": "Complete CCTV surveillance",
    "contact.vehiclesSafe": "Your vehicles are safe with us",
    "contact.quickEnquiry": "Quick Enquiry",
    "contact.fastestResponse": "For the fastest response, reach out to 88Hari on WhatsApp. We typically respond within minutes!",
    "contact.chatWith": "Chat with 88HARI",

    // About Page
    "about.badge": "Who We Are",
    "about.title": "About",
    "about.titleHighlight": "88 Auto",
    "about.subtitle": "Your trusted partner for all automotive consulting and parking solutions since 2022.",
    "about.storyBadge": "Our Story",
    "about.storyTitle": "Built on",
    "about.storyHighlight": "Trust",
    "about.story1": "88 Auto Consulting & Car Parking was founded with a simple mission: to provide honest, reliable, and comprehensive automotive services to our community. What started as a small consulting practice has grown into a full-service automotive solutions provider.",
    "about.story2": "Over the years, we've helped hundreds of clients with vehicle purchases, documentation, insurance, and secure parking solutions. Our commitment to customer satisfaction and transparent dealings has earned us the trust of our community.",
    "about.story3": "Today, we offer a complete range of services including vehicle consulting, documentation assistance, insurance services, and parking rental for all types of vehicles from cars to heavy machinery.",
    "about.yearsExp": "Years Experience",
    "about.happyClients": "Happy Clients",
    "about.vehiclesConsulted": "Vehicles Consulted",
    "about.satisfaction": "Satisfaction",
    "about.missionTitle": "Our Mission",
    "about.missionDesc": "To provide exceptional automotive consulting and parking services that exceed customer expectations. We aim to simplify vehicle ownership and management through expert guidance, transparent processes, and reliable solutions.",
    "about.visionTitle": "Our Vision",
    "about.visionDesc": "To become the most trusted name in automotive consulting in our region. We envision a future where every vehicle owner has access to honest advice and secure parking solutions at affordable rates.",
    "about.valuesBadge": "What We Stand For",
    "about.valuesTitle": "Our",
    "about.valuesHighlight": "Values",
    "about.integrity": "Integrity",
    "about.integrityDesc": "We believe in honest dealings and transparent communication with every client.",
    "about.customerFirst": "Customer First",
    "about.customerFirstDesc": "Your satisfaction is our priority. We go the extra mile to exceed expectations.",
    "about.excellence": "Excellence",
    "about.excellenceDesc": "We strive for excellence in everything we do, from consulting to customer service.",

    // Services Page
    "servicesPage.badge": "Our Expertise",
    "servicesPage.title": "Professional",
    "servicesPage.titleHighlight": "Services",
    "servicesPage.subtitle": "Comprehensive auto consulting services tailored to meet all your vehicle needs. Expert guidance at every step.",
    "servicesPage.enquireNow": "Enquire Now",
    "servicesPage.vehicleConsulting": "Vehicle Consulting",
    "servicesPage.vehicleConsultingDesc": "Expert guidance on buying, selling, and evaluating vehicles. We help you make informed decisions.",
    "servicesPage.documentation": "Documentation",
    "servicesPage.documentationDesc": "Complete assistance with RC transfer, insurance, permits, and all vehicle-related paperwork.",
    "servicesPage.insurance": "Insurance Services",
    "servicesPage.insuranceDesc": "Comprehensive vehicle insurance solutions with the best coverage at competitive rates.",
    "servicesPage.maintenance": "Maintenance Advisory",
    "servicesPage.maintenanceDesc": "Professional advice on vehicle maintenance, service schedules, and repair recommendations.",
    "servicesPage.valuation": "Market Valuation",
    "servicesPage.valuationDesc": "Accurate market value assessment for your vehicles based on current market trends.",
    "servicesPage.fleet": "Fleet Management",
    "servicesPage.fleetDesc": "Comprehensive fleet management solutions for businesses with multiple vehicles.",
    "servicesPage.marketAnalysis": "Market Analysis",
    "servicesPage.priceNegotiation": "Price Negotiation",
    "servicesPage.vehicleInspection": "Vehicle Inspection",
    "servicesPage.purchaseGuidance": "Purchase Guidance",
    "servicesPage.rcTransfer": "RC Transfer",
    "servicesPage.permitServices": "Permit Services",
    "servicesPage.licenseRenewal": "License Renewal",
    "servicesPage.nocProcessing": "NOC Processing",
    "servicesPage.newInsurance": "New Insurance",
    "servicesPage.renewal": "Renewal",
    "servicesPage.claimAssistance": "Claim Assistance",
    "servicesPage.policyComparison": "Policy Comparison",
    "servicesPage.servicePlanning": "Service Planning",
    "servicesPage.repairEstimates": "Repair Estimates",
    "servicesPage.mechanicReferrals": "Mechanic Referrals",
    "servicesPage.warrantyGuidance": "Warranty Guidance",
    "servicesPage.fairMarketValue": "Fair Market Value",
    "servicesPage.resaleEstimates": "Resale Estimates",
    "servicesPage.depreciationAnalysis": "Depreciation Analysis",
    "servicesPage.tradeInValues": "Trade-in Values",
    "servicesPage.fleetOptimization": "Fleet Optimization",
    "servicesPage.costAnalysis": "Cost Analysis",
    "servicesPage.complianceManagement": "Compliance Management",
    "servicesPage.driverManagement": "Driver Management",
  },
  ta: {
    // Navbar
    "nav.home": "முகப்பு",
    "nav.services": "சேவைகள்",
    "nav.parking": "பார்க்கிங் வாடகை",
    "nav.about": "எங்களைப் பற்றி",
    "nav.contact": "தொடர்பு",
    "nav.getQuote": "விலை பெறுக",

    // Hero
    "hero.badge": "2022 முதல் நம்பகமானது",
    "hero.title1": "உங்கள் நம்பகமான",
    "hero.title2": "வாகன கூட்டாளி",
    "hero.subtitle": "உங்கள் அனைத்து வாகனங்களுக்கும் நிபுணர் ஆலோசனை சேவைகள் மற்றும் பாதுகாப்பான பார்க்கிங் தீர்வுகள். கார்கள், லாரிகள், டிரக்குகள் மற்றும் கனரக இயந்திரங்கள் — நாங்கள் உங்களுக்கு உதவுவோம்.",
    "hero.contactNow": "இப்போது தொடர்புகொள்ளுங்கள்",
    "hero.ourServices": "எங்கள் சேவைகள்",
    "hero.happyClients": "மகிழ்ச்சியான வாடிக்கையாளர்கள்",
    "hero.yearsExp": "ஆண்டுகள் அனுபவம்",
    "hero.satisfaction": "திருப்தி",
    "hero.feature.vehicles": "100+ வாகனங்கள்",
    "hero.feature.secure": "100% பாதுகாப்பு",
    "hero.feature.service": "24/7 சேவை",
    "hero.feature.years": "3+ ஆண்டுகள்",

    // Services
    "services.badge": "நாங்கள் வழங்குவது",
    "services.title": "எங்கள்",
    "services.titleHighlight": "சேவைகள்",
    "services.subtitle": "ஆட்டோ ஆலோசனை முதல் வணிக வாகன விற்பனை மற்றும் பாதுகாப்பான பார்க்கிங் வரை — முழுமையான வாகன தீர்வுகளை வழங்குகிறோம்.",
    "services.autoConsulting": "ஆட்டோ ஆலோசனை",
    "services.autoConsultingDesc": "வாகனங்களை வாங்குதல், விற்பனை மற்றும் மதிப்பீடு செய்வதில் நிபுணர் வழிகாட்டுதல்.",
    "services.commercialVehicle": "வணிக வாகன விற்பனை",
    "services.commercialVehicleDesc": "லாரிகள், வேன்கள், பஸ்கள் மற்றும் டிரக்குகளை சிறந்த விலையில் வாங்கவும் விற்கவும்.",
    "services.documentation": "ஆவணமாக்கல்",
    "services.documentationDesc": "RC மாற்றம், காப்பீடு, அனுமதிகள் மற்றும் அனைத்து வாகன தொடர்பான காகித வேலைகளுக்கு முழு உதவி.",
    "services.parking": "24/7 பார்க்கிங்",
    "services.parkingDesc": "அனைத்து வாகனங்களுக்கும் CCTV கண்காணிப்புடன் பாதுகாப்பான பார்க்கிங். ₹800/மாதம்.",
    "services.valuation": "சந்தை மதிப்பீடு",
    "services.valuationDesc": "தற்போதைய சந்தை போக்குகளின் அடிப்படையில் உங்கள் வாகனங்களுக்கான துல்லியமான சந்தை மதிப்பு மதிப்பீடு.",
    "services.maintenance": "பராமரிப்பு ஆலோசனை",
    "services.maintenanceDesc": "வாகன பராமரிப்பு, சேவை அட்டவணைகள் மற்றும் பழுதுபார்ப்பு பரிந்துரைகள் பற்றிய தொழில்முறை ஆலோசனை.",
    "services.contactUs": "இப்போது தொடர்புகொள்ளுங்கள்",

    // Parking
    "parking.badge": "24/7 பாதுகாப்பான பார்க்கிங்",
    "parking.title": "பார்க்கிங்",
    "parking.titleHighlight": "வாடகை",
    "parking.subtitle": "அனைத்து வகையான வாகனங்களுக்கும் CCTV கண்காணிப்புடன் பாதுகாப்பான பார்க்கிங்.",
    "parking.bookNow": "இப்போது பதிவு செய்க",
    "parking.perDay": "/மாதம்",
    "parking.location": "இடம்",
    "parking.address": "மோகனூர் சாலை, நாமக்கல் சர்வீஸ் ரோடு, பொன்னி காங்கிரீட் அருகில், நாமக்கல்",
    "parking.car": "கார்",
    "parking.lorry": "லாரி",
    "parking.van": "வேன்/ஜீப்",
    "parking.bus": "பஸ்",
    "parking.dipper": "டிப்பர்",
    "parking.borewell": "போர்வெல்",

    // Parking Page Features
    "parkingPage.badge": "பாதுகாப்பான பார்க்கிங்",
    "parkingPage.title": "வாகன",
    "parkingPage.titleHighlight": "பார்க்கிங் வாடகை",
    "parkingPage.subtitle": "அனைத்து வகையான வாகனங்களுக்கும் பாதுகாப்பான பார்க்கிங் தீர்வுகள். கார்கள் முதல் கனரக இயந்திரங்கள் வரை.",
    "parkingPage.security": "24/7 பாதுகாப்பு",
    "parkingPage.securityDesc": "இரவும் பகலும் பாதுகாப்பு.",
    "parkingPage.cctv": "CCTV கண்காணிப்பு",
    "parkingPage.cctvDesc": "முழு பாதுகாப்புக்கான கண்காணிப்பு.",
    "parkingPage.flexible": "நெகிழ்வான நேரம்",
    "parkingPage.flexibleDesc": "எந்த நேரத்திலும் அணுகல்.",
    "parkingPage.safe": "பாதுகாப்பான காவல்",
    "parkingPage.safeDesc": "பாதுகாப்பான விசை மேலாண்மை.",

    // Booking
    "booking.title": "பார்க்கிங் பதிவு",
    "booking.name": "உங்கள் பெயர்",
    "booking.phone": "தொலைபேசி எண்",
    "booking.vehicle": "வாகன வகை",
    "booking.selectVehicle": "வாகன வகையைத் தேர்ந்தெடுக்கவும்",
    "booking.startDate": "தொடக்க தேதி",
    "booking.endDate": "முடிவு தேதி",
    "booking.pickDate": "தேதி தேர்ந்தெடுக்கவும்",
    "booking.submit": "WhatsApp மூலம் பதிவு செய்க",

    // Why Choose Us
    "why.badge": "ஏன் 88 ஆட்டோ",
    "why.title": "ஏன்",
    "why.titleHighlight": "எங்களைத் தேர்வு செய்ய வேண்டும்",
    "why.subtitle": "நாங்கள் அனைத்து சேவைகளுக்கும் நிபுணத்துவம், பாதுகாப்பு மற்றும் நம்பிக்கையை வழங்குகிறோம்.",
    "why.experience": "3+ ஆண்டுகள் அனுபவம்",
    "why.experienceDesc": "ஆட்டோ ஆலோசனை மற்றும் வாகன சேவைகளில் நிரூபிக்கப்பட்ட பதிவு.",
    "why.security": "24/7 பாதுகாப்பு",
    "why.securityDesc": "இரவும் பகலும் CCTV கண்காணிப்பு மற்றும் பாதுகாப்பான வளாகம்.",
    "why.pricing": "வெளிப்படையான விலை",
    "why.pricingDesc": "மறைக்கப்பட்ட கட்டணங்கள் இல்லை. தெளிவான மற்றும் போட்டி விகிதங்கள்.",
    "why.support": "நிபுணர் ஆதரவு",
    "why.supportDesc": "உங்கள் அனைத்து வாகன தேவைகளுக்கும் தொழில்முறை வழிகாட்டுதல்.",
    "why.clients": "வாடிக்கையாளர்கள்",
    "why.vehicles": "ஆலோசிக்கப்பட்ட வாகனங்கள்",
    "why.years": "ஆண்டுகள் அனுபவம்",

    // Testimonials
    "testimonials.badge": "சான்றுகள்",
    "testimonials.title": "எங்கள்",
    "testimonials.titleHighlight": "வாடிக்கையாளர்கள் சொல்வது",

    // Footer
    "footer.about": "ஆட்டோ ஆலோசனை, பார்க்கிங் தீர்வுகள் & வணிக வாகன விற்பனைக்கான உங்கள் நம்பகமான கூட்டாளி.",
    "footer.quickLinks": "விரைவு இணைப்புகள்",
    "footer.services": "சேவைகள்",
    "footer.contactUs": "எங்களை தொடர்பு கொள்ளுங்கள்",
    "footer.autoConsulting": "ஆட்டோ ஆலோசனை",
    "footer.commercialVehicleSales": "வணிக வாகன விற்பனை",
    "footer.parkingRental": "பார்க்கிங் வாடகை (24/7)",
    "footer.vehicleTypes": "லாரி / வேன் / பஸ் / கார்/",
    "footer.cctvSurveillance": "CCTV கண்காணிப்பு",
    "footer.copyright": "© 2026 88 ஆட்டோ கன்சல்டிங் & கார் பார்க்கிங். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",

    // Contact Page
    "contact.badge": "தொடர்பு கொள்ளுங்கள்",
    "contact.title": "எங்களை",
    "contact.titleHighlight": "தொடர்புகொள்ளுங்கள்",
    "contact.subtitle": "கேள்விகள் உள்ளதா? உதவ நாங்கள் இருக்கிறோம்! கீழே உள்ள வழிகளில் எங்களை தொடர்பு கொள்ளுங்கள்.",
    "contact.ownerRole": "உரிமையாளர் & தலைமை ஆலோசகர்",
    "contact.ownerDesc": "ஆட்டோமோட்டிவ் துறையில் பல ஆண்டுகள் அனுபவத்துடன், 88ஹரி நூற்றுக்கணக்கான வாடிக்கையாளர்களுக்கு வாகன ஆலோசனை, விற்பனை மற்றும் பாதுகாப்பான பார்க்கிங் தீர்வுகளில் உதவியுள்ளார்.",
    "contact.whatsapp": "WhatsApp",
    "contact.callNow": "இப்போது அழைக்கவும்",
    "contact.howToReach": "எப்படி",
    "contact.reachHighlight": "எங்களை தொடர்பு கொள்வது",
    "contact.primaryContact": "88ஹரி",
    "contact.location": "இடம்",
    "contact.availability": "கிடைக்கும் நேரம்",
    "contact.available247": "24/7 கிடைக்கும்",
    "contact.parkingOpen": "பார்க்கிங் வசதி எப்போதும் திறந்திருக்கும்",
    "contact.security": "பாதுகாப்பு",
    "contact.cctvSurveillance": "முழுமையான CCTV கண்காணிப்பு",
    "contact.vehiclesSafe": "உங்கள் வாகனங்கள் எங்களிடம் பாதுகாப்பாக உள்ளன",
    "contact.quickEnquiry": "விரைவு விசாரணை",
    "contact.fastestResponse": "வேகமான பதிலுக்கு, WhatsApp-ல் 88ஹரியை தொடர்பு கொள்ளுங்கள். நாங்கள் பொதுவாக நிமிடங்களில் பதிலளிப்போம்!",
    "contact.chatWith": "88ஹரியுடன் அரட்டை",

    // About Page
    "about.badge": "நாங்கள் யார்",
    "about.title": "எங்களைப்",
    "about.titleHighlight": "பற்றி",
    "about.subtitle": "2022 முதல் அனைத்து வாகன ஆலோசனை மற்றும் பார்க்கிங் தீர்வுகளுக்கான உங்கள் நம்பகமான கூட்டாளி.",
    "about.storyBadge": "எங்கள் கதை",
    "about.storyTitle": "நம்பிக்கையில்",
    "about.storyHighlight": "கட்டப்பட்டது",
    "about.story1": "88 ஆட்டோ கன்சல்டிங் & கார் பார்க்கிங் ஒரு எளிய நோக்கத்துடன் நிறுவப்பட்டது: நேர்மையான, நம்பகமான மற்றும் விரிவான வாகன சேவைகளை எங்கள் சமூகத்திற்கு வழங்குவது.",
    "about.story2": "பல ஆண்டுகளாக, வாகன வாங்குதல், ஆவணமாக்கல், காப்பீடு மற்றும் பாதுகாப்பான பார்க்கிங் தீர்வுகளில் நூற்றுக்கணக்கான வாடிக்கையாளர்களுக்கு உதவியுள்ளோம்.",
    "about.story3": "இன்று, கார்கள் முதல் கனரக இயந்திரங்கள் வரை அனைத்து வகையான வாகனங்களுக்கும் வாகன ஆலோசனை, ஆவணமாக்கல் உதவி, காப்பீடு சேவைகள் மற்றும் பார்க்கிங் வாடகை உள்ளிட்ட முழுமையான சேவைகளை வழங்குகிறோம்.",
    "about.yearsExp": "ஆண்டுகள் அனுபவம்",
    "about.happyClients": "மகிழ்ச்சியான வாடிக்கையாளர்கள்",
    "about.vehiclesConsulted": "ஆலோசிக்கப்பட்ட வாகனங்கள்",
    "about.satisfaction": "திருப்தி",
    "about.missionTitle": "எங்கள் நோக்கம்",
    "about.missionDesc": "வாடிக்கையாளர்கள் மகிழும் வகையில் நல்ல வாகன ஆலோசனை மற்றும் பார்க்கிங் சேவைகள் வழங்குவது.",
    "about.visionTitle": "எங்கள் பார்வை",
    "about.visionDesc": "எங்கள் பகுதியில் வாகன விஷயங்களில் மக்கள் நம்பி அணுகும் நிறுவனம் ஆக வேண்டும்.",
    "about.valuesBadge": "நாங்கள் நிற்பது",
    "about.valuesTitle": "எங்கள்",
    "about.valuesHighlight": "மதிப்புகள்",
    "about.integrity": "நேர்மை",
    "about.integrityDesc": "ஒவ்வொரு வாடிக்கையாளருடனும் நேர்மையான உறவு மற்றும் வெளிப்படையான தொடர்பில் நாங்கள் நம்புகிறோம்.",
    "about.customerFirst": "வாடிக்கையாளர் முதலில்",
    "about.customerFirstDesc": "உங்கள் திருப்தியே எங்கள் முன்னுரிமை. எதிர்பார்ப்புகளை மீறுவதற்கு நாங்கள் கூடுதல் மைல் செல்கிறோம்.",
    "about.excellence": "சிறப்பு",
    "about.excellenceDesc": "ஆலோசனை முதல் வாடிக்கையாளர் சேவை வரை நாங்கள் செய்யும் அனைத்திலும் சிறப்பை நோக்கி பாடுபடுகிறோம்.",

    // Services Page
    "servicesPage.badge": "எங்கள் நிபுணத்துவம்",
    "servicesPage.title": "தொழில்முறை",
    "servicesPage.titleHighlight": "சேவைகள்",
    "servicesPage.subtitle": "உங்கள் அனைத்து வாகன தேவைகளையும் பூர்த்தி செய்ய விரிவான ஆட்டோ ஆலோசனை சேவைகள். ஒவ்வொரு படியிலும் நிபுணர் வழிகாட்டுதல்.",
    "servicesPage.enquireNow": "இப்போது விசாரிக்கவும்",
    "servicesPage.vehicleConsulting": "வாகன ஆலோசனை",
    "servicesPage.vehicleConsultingDesc": "வாகனங்களை வாங்குதல், விற்பனை மற்றும் மதிப்பீடு செய்வதில் நிபுணர் வழிகாட்டுதல். தகவலறிந்த முடிவுகளை எடுக்க உதவுகிறோம்.",
    "servicesPage.documentation": "ஆவணமாக்கல்",
    "servicesPage.documentationDesc": "RC மாற்றம், காப்பீடு, அனுமதிகள் மற்றும் அனைத்து வாகன தொடர்பான காகித வேலைகளுக்கு முழு உதவி.",
    "servicesPage.insurance": "காப்பீட்டு சேவைகள்",
    "servicesPage.insuranceDesc": "போட்டி விகிதங்களில் சிறந்த காப்பீட்டுடன் விரிவான வாகன காப்பீட்டு தீர்வுகள்.",
    "servicesPage.maintenance": "பராமரிப்பு ஆலோசனை",
    "servicesPage.maintenanceDesc": "வாகன பராமரிப்பு, சேவை அட்டவணைகள் மற்றும் பழுதுபார்ப்பு பரிந்துரைகள் பற்றிய தொழில்முறை ஆலோசனை.",
    "servicesPage.valuation": "சந்தை மதிப்பீடு",
    "servicesPage.valuationDesc": "தற்போதைய சந்தை போக்குகளின் அடிப்படையில் உங்கள் வாகனங்களுக்கான துல்லியமான சந்தை மதிப்பு மதிப்பீடு.",
    "servicesPage.fleet": "பேட்டை மேலாண்மை",
    "servicesPage.fleetDesc": "பல வாகனங்களைக் கொண்ட வணிகங்களுக்கான விரிவான பேட்டை மேலாண்மை தீர்வுகள்.",
    "servicesPage.marketAnalysis": "சந்தை பகுப்பாய்வு",
    "servicesPage.priceNegotiation": "விலை பேச்சுவார்த்தை",
    "servicesPage.vehicleInspection": "வாகன ஆய்வு",
    "servicesPage.purchaseGuidance": "கொள்முதல் வழிகாட்டுதல்",
    "servicesPage.rcTransfer": "RC மாற்றம்",
    "servicesPage.permitServices": "அனுமதி சேவைகள்",
    "servicesPage.licenseRenewal": "உரிமம் புதுப்பித்தல்",
    "servicesPage.nocProcessing": "NOC செயலாக்கம்",
    "servicesPage.newInsurance": "புதிய காப்பீடு",
    "servicesPage.renewal": "புதுப்பித்தல்",
    "servicesPage.claimAssistance": "உரிமை உதவி",
    "servicesPage.policyComparison": "கொள்கை ஒப்பீடு",
    "servicesPage.servicePlanning": "சேவை திட்டமிடல்",
    "servicesPage.repairEstimates": "பழுது மதிப்பீடுகள்",
    "servicesPage.mechanicReferrals": "மெக்கானிக் பரிந்துரைகள்",
    "servicesPage.warrantyGuidance": "உத்தரவாத வழிகாட்டுதல்",
    "servicesPage.fairMarketValue": "நியாயமான சந்தை மதிப்பு",
    "servicesPage.resaleEstimates": "மறுவிற்பனை மதிப்பீடுகள்",
    "servicesPage.depreciationAnalysis": "தேய்மான பகுப்பாய்வு",
    "servicesPage.tradeInValues": "பரிவர்த்தனை மதிப்புகள்",
    "servicesPage.fleetOptimization": "பேட்டை மேம்படுத்தல்",
    "servicesPage.costAnalysis": "செலவு பகுப்பாய்வு",
    "servicesPage.complianceManagement": "இணக்க மேலாண்மை",
    "servicesPage.driverManagement": "ஓட்டுநர் மேலாண்மை",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("language") as Language) || "en";
    }
    return "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations["en"]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
