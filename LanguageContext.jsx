import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    navHome: "Home",
    navExplore: "Explore Destinations",
    navAttractions: "Attractions",
    navHotels: "Hotels & Dining",
    navPlanner: "Travel Planner",
    navNearby: "Nearby & Maps",
    navEmergency: "Emergency Info",
    navLogin: "Sign In",
    navProfile: "My Profile",
    searchPlaceholder: "Where do you want to explore in India?",
    heroTitle: "Discover India with Confidence & Ease",
    heroSubtitle: "Your smart, multilingual travel companion for attractions, heritage, hotels, maps & instant local assistance.",
    exploreTirupatiNow: "Explore Tirupati Hub",
    popularDestinationsTitle: "Popular Travel Destinations in India",
    popularDestinationsSub: "Select a city to discover temples, attractions, accommodations, and travel guides.",
    featuredAttractionsTitle: "Must-Visit Tourist Attractions",
    hotelsAndDiningTitle: "Top Places to Stay & Dine",
    travelPlannerTitle: "Smart Travel Planner & Expense Estimator",
    nearbyTitle: "Interactive Map & Geolocation Discovery",
    emergencyTitle: "24/7 Verified Emergency & Tourist Helplines",
    emergencySubtitle: "One-click access to police, ambulance, hospitals, and pilgrim support centers in Tirupati.",
    filterAll: "All",
    filterTemples: "Temples & Heritage",
    filterHotels: "Hotels & Choultries",
    filterRestaurants: "Restaurants & Food",
    filterEmergency: "Hospitals & Police",
    getDirections: "Get Directions",
    calculateDistance: "Calculate Distance",
    bestTimeToVisit: "Best Time to Visit",
    timings: "Timings",
    entryFee: "Entry Fee",
    address: "Address",
    reviews: "Reviews",
    createPlan: "Build My Itinerary",
    saveItinerary: "Save Plan",
    callNow: "Call Now",
    switchLanguage: "Language",
    sampleDataNotice: "Viewing verified real-time sample data for Tirupati",
    langEn: "English",
    langHi: "हिंदी (Hindi)",
    langTe: "తెలుగు (Telugu)"
  },
  hi: {
    navHome: "मुख्य पृष्ठ",
    navExplore: "डेस्टिनेशन खोजें",
    navAttractions: "दर्शनीय स्थल",
    navHotels: "होटल और भोजन",
    navPlanner: "यात्रा योजना",
    navNearby: "आस-पास और नक्शा",
    navEmergency: "आपातकालीन जानकारी",
    navLogin: "साइन इन करें",
    navProfile: "मेरी प्रोफ़ाइल",
    searchPlaceholder: "आप भारत में कहां घूमना चाहते हैं?",
    heroTitle: "आत्मविश्वास के साथ भारत की यात्रा करें",
    heroSubtitle: "मंदिरों, विरासतों, होटलों, नक्शों और स्थानीय भाषा सहायता के लिए आपका स्मार्ट ट्रैवल साथी।",
    exploreTirupatiNow: "तिरुपति गाइड देखें",
    popularDestinationsTitle: "भारत के प्रसिद्ध पर्यटन स्थल",
    popularDestinationsSub: "मंदिरों, आकर्षणों और ठहरने की जगहों को खोजने के लिए एक शहर चुनें।",
    featuredAttractionsTitle: "प्रमुख पर्यटक आकर्षण",
    hotelsAndDiningTitle: "प्रसिद्ध होटल और रेस्टोरेंट",
    travelPlannerTitle: "स्मार्ट ट्रैवल प्लानर और बजट कैलकुलेटर",
    nearbyTitle: "इंटरैक्टिव मैप और पास के स्थान",
    emergencyTitle: "24/7 सत्यापित आपातकालीन सहायता",
    emergencySubtitle: "पुलिस, एम्बुलेंस, अस्पतालों और तीर्थयात्री सहायता केंद्रों के लिए सीधे कॉल करें।",
    filterAll: "सभी",
    filterTemples: "मंदिर और विरासत",
    filterHotels: "होटल और सराय",
    filterRestaurants: "रेस्टोरेंट और भोजन",
    filterEmergency: "अस्पताल और पुलिस",
    getDirections: "दिशा-निर्देश प्राप्त करें",
    calculateDistance: "दूरी की गणना करें",
    bestTimeToVisit: "यात्रा का सबसे अच्छा समय",
    timings: "समय",
    entryFee: "प्रवेश शुल्क",
    address: "पता",
    reviews: "समीक्षाएं",
    createPlan: "मेरी यात्रा योजना बनाएं",
    saveItinerary: "योजना सहेजें",
    callNow: "अभी कॉल करें",
    switchLanguage: "भाषा",
    sampleDataNotice: "तिरुपति के लिए सत्यापित नमूना डेटा दिखाया जा रहा है",
    langEn: "English",
    langHi: "हिंदी (Hindi)",
    langTe: "తెలుగు (Telugu)"
  },
  te: {
    navHome: "ముఖ్య పేజీ",
    navExplore: "లక్ష్యస్థానాలు",
    navAttractions: "దర్శనీయ స్థలాలు",
    navHotels: "హోటళ్ళు & భోజనం",
    navPlanner: "ప్రయాణ ప్రణాళిక",
    navNearby: "సమీప స్థలాలు & మ్యాప్",
    navEmergency: "అత్యవసర సమాచారం",
    navLogin: "సైన్ ఇన్ చేయండి",
    navProfile: "నా ప్రొఫైల్",
    searchPlaceholder: "మీరు భారతదేశంలో ఎక్కడ తిరగాలనుకుంటున్నారు?",
    heroTitle: "భారతదేశాన్ని సులభంగా & సంతోషంగా సందర్శించండి",
    heroSubtitle: "ఆలయాలు, హోటళ్ళు, మ్యాప్‌లు మరియు స్థానిక సమాచారం కోసం మీ స్మార్ట్ ప్రయాణ తోడు.",
    exploreTirupatiNow: "తిరుపతి గైడ్ చూడండి",
    popularDestinationsTitle: "భారతదేశంలో ప్రముఖ పర్యాటక ప్రాంతాలు",
    popularDestinationsSub: "ఆలయాలు, పర్యాటక ప్రాంతాలు మరియు హోటళ్లను చూడటానికి ఒక నగరాన్ని ఎంచుకోండి.",
    featuredAttractionsTitle: "ముఖ్యమైన పర్యాటక ప్రాంతాలు",
    hotelsAndDiningTitle: "ప్రసిద్ధ హోటళ్ళు & రెస్టారెంట్లు",
    travelPlannerTitle: "స్మార్ట్ ట్రావెల్ ప్లానర్ & బడ్జెట్ అంచనా",
    nearbyTitle: "ఇంటరాక్టివ్ మ్యాప్ & సమీప స్థలాలు",
    emergencyTitle: "24/7 అత్యవసర సహాయ కేంద్రాలు",
    emergencySubtitle: "పోలీసు, అంబులెన్స్, ఆసుపత్రులు మరియు తిరుమల తీర్థయాత్రికుల సహాయం కోసం నేరుగా కాల్ చేయండి.",
    filterAll: "అన్నీ",
    filterTemples: "ఆలయాలు & వారసత్వం",
    filterHotels: "హోటళ్ళు & వసతి గృహాలు",
    filterRestaurants: "రెస్టారెంట్లు & భోజనం",
    filterEmergency: "ఆసుపత్రులు & పోలీసు",
    getDirections: "దారికై మ్యాప్ చూడండి",
    calculateDistance: "దూరాన్ని లెక్కించండి",
    bestTimeToVisit: "సందర్శించడానికి ఉత్తమ సమయం",
    timings: "సమయాలు",
    entryFee: "ప్రవేశ రుసుము",
    address: "చిరునామా",
    reviews: "సమీక్షలు",
    createPlan: "నా ప్లాన్ తయారుచేయి",
    saveItinerary: "ప్లాన్ సేవ్ చేయి",
    callNow: "కాల్ చేయండి",
    switchLanguage: "భాష",
    sampleDataNotice: "తిరుపతి కోసం ధృవీకరించబడిన డేటా చూపబడుతోంది",
    langEn: "English",
    langHi: "हिंदी (Hindi)",
    langTe: "తెలుగు (Telugu)"
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('travelmate_lang') || 'en';
  });

  const changeLanguage = (newLang) => {
    if (translations[newLang]) {
      setLang(newLang);
      localStorage.setItem('travelmate_lang', newLang);
    }
  };

  const t = (key) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, t, languages: ['en', 'hi', 'te'] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
