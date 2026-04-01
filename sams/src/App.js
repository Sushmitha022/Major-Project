import { useState, useRef, useEffect } from "react";

// ─── Translations ─────────────────────────────────────────────────────────────
const T = {
  en: {
    appName: "Smart Agriculture Management System",
    tagline: "AgriTech Innovation for Smart Farming",
    loginTitle: "Login to Continue",
    email: "EMAIL", password: "PASSWORD",
    login: "Login", logout: "Logout", signup: "Sign Up",
    noAccount: "Don't have an account?", haveAccount: "Already have an account?",
    dashboard: "DASHBOARD",
    welcomeTitle: "Welcome to Smart", welcomeGreen: "Agriculture System",
    welcomeSub: "Monitor your fields, predict crop diseases, and optimize your farming operations with intelligent tools.",
    irrigation: "Water Irrigation Monitoring",
    irrigationDesc: "Monitor soil moisture levels and control irrigation systems efficiently. Get real-time data and smart scheduling.",
    disease: "Crop Disease Prediction",
    diseaseDesc: "Upload crop images to detect diseases and get fertilizer & pesticide recommendations powered by AI.",
    explore: "Explore →",
    cropDetection: "Crop Disease Detection",
    cropDetectionSub: "Upload a crop image and get instant disease analysis with fertilizer & pesticide recommendations.",
    uploadTitle: "Upload Crop Image",
    dropHere: "Drop your crop image here",
    dropSub: "or click to browse · PNG, JPG up to 10MB",
    uploadBtn: "Upload Crop Image",
    cropInfo: "Crop Information",
    cropType: "CROP TYPE", selectCrop: "Select crop type",
    growthStage: "GROWTH STAGE", selectStage: "Select growth stage",
    soilType: "SOIL TYPE", location: "LOCATION",
    analyzeBtn: "Analyze Disease",
    analysisResults: "Analysis Results",
    analysisComplete: "Analysis Complete",
    analysisResultsSub: "Results based on image & crop data",
    diseaseDetected: "Disease Detected",
    confidence: "Confidence",
    recFertilizer: "Recommended Fertilizer",
    recPesticide: "Recommended Pesticide",
    prevTips: "Prevention Tips",
    chemical: "Chemical Solutions",
    organic: "Organic Solutions",
    preventive: "Preventive Practices",
    budgetTitle: "Budget-Based Products",
    budgetLow: "Low Budget ₹150–₹300",
    budgetMed: "Medium ₹300–₹800",
    budgetHigh: "High ₹800+",
    buyNow: "Buy Now",
    videoGuide: "Natural Fertilizer Video Guide",
    chatTitle: "AgriBot Assistant",
    chatPlaceholder: "Ask about crops, diseases, fertilizers…",
    send: "Send",
    voiceBtn: "🎤",
    lang: "Language",
    analyzing: "Analyzing your crop image…",
    healthy: "Healthy Plant",
    na: "N/A",
  },
  hi: {
    appName: "स्मार्ट कृषि प्रबंधन प्रणाली",
    tagline: "स्मार्ट खेती के लिए एग्रीटेक नवाचार",
    loginTitle: "लॉगिन करें",
    email: "ईमेल", password: "पासवर्ड",
    login: "लॉगिन", logout: "लॉगआउट", signup: "साइन अप",
    noAccount: "खाता नहीं है?", haveAccount: "पहले से खाता है?",
    dashboard: "डैशबोर्ड",
    welcomeTitle: "स्वागत है स्मार्ट", welcomeGreen: "कृषि प्रणाली में",
    welcomeSub: "अपने खेतों की निगरानी करें, फसल रोगों का पूर्वानुमान करें।",
    irrigation: "जल सिंचाई निगरानी",
    irrigationDesc: "मिट्टी की नमी के स्तर को मॉनिटर करें और सिंचाई प्रणालियों को कुशलतापूर्वक नियंत्रित करें।",
    disease: "फसल रोग पूर्वानुमान",
    diseaseDesc: "फसल छवियाँ अपलोड करें और AI द्वारा संचालित रोग पहचान और अनुशंसाएँ प्राप्त करें।",
    explore: "अन्वेषण करें →",
    cropDetection: "फसल रोग पहचान",
    cropDetectionSub: "फसल की छवि अपलोड करें और तत्काल रोग विश्लेषण प्राप्त करें।",
    uploadTitle: "फसल छवि अपलोड करें",
    dropHere: "यहाँ छवि छोड़ें",
    dropSub: "या ब्राउज़ करें · PNG, JPG 10MB तक",
    uploadBtn: "फसल छवि अपलोड करें",
    cropInfo: "फसल जानकारी",
    cropType: "फसल प्रकार", selectCrop: "फसल प्रकार चुनें",
    growthStage: "विकास चरण", selectStage: "विकास चरण चुनें",
    soilType: "मिट्टी प्रकार", location: "स्थान",
    analyzeBtn: "रोग विश्लेषण करें",
    analysisResults: "विश्लेषण परिणाम",
    analysisComplete: "विश्लेषण पूर्ण",
    analysisResultsSub: "छवि और फसल डेटा के आधार पर परिणाम",
    diseaseDetected: "रोग पाया गया",
    confidence: "विश्वास",
    recFertilizer: "अनुशंसित उर्वरक",
    recPesticide: "अनुशंसित कीटनाशक",
    prevTips: "रोकथाम सुझाव",
    chemical: "रासायनिक समाधान",
    organic: "जैविक समाधान",
    preventive: "निवारक अभ्यास",
    budgetTitle: "बजट आधारित उत्पाद",
    budgetLow: "कम बजट ₹150–₹300",
    budgetMed: "मध्यम ₹300–₹800",
    budgetHigh: "उच्च ₹800+",
    buyNow: "अभी खरीदें",
    videoGuide: "प्राकृतिक उर्वरक वीडियो गाइड",
    chatTitle: "एग्रीबोट सहायक",
    chatPlaceholder: "फसल, रोग, उर्वरक के बारे में पूछें…",
    send: "भेजें",
    voiceBtn: "🎤",
    lang: "भाषा",
    analyzing: "फसल छवि का विश्लेषण हो रहा है…",
    healthy: "स्वस्थ पौधा",
    na: "N/A",
  },
  te: {
    appName: "స్మార్ట్ వ్యవసాయ నిర్వహణ వ్యవస్థ",
    tagline: "స్మార్ట్ వ్యవసాయం కోసం అగ్రీటెక్ ఆవిష్కరణ",
    loginTitle: "లాగిన్ చేయండి",
    email: "ఇమెయిల్", password: "పాస్‌వర్డ్",
    login: "లాగిన్", logout: "లాగౌట్", signup: "సైన్ అప్",
    noAccount: "అకౌంట్ లేదా?", haveAccount: "ఇప్పటికే అకౌంట్ ఉందా?",
    dashboard: "డాష్‌బోర్డ్",
    welcomeTitle: "స్వాగతం స్మార్ట్", welcomeGreen: "వ్యవసాయ వ్యవస్థకు",
    welcomeSub: "మీ పొలాలను పర్యవేక్షించండి, పంట వ్యాధులను అంచనా వేయండి.",
    irrigation: "నీటి సేద్య పర్యవేక్షణ",
    irrigationDesc: "నేల తేమ స్థాయిలను పర్యవేక్షించండి మరియు సాగు వ్యవస్థలను సమర్థవంతంగా నియంత్రించండి.",
    disease: "పంట వ్యాధి అంచనా",
    diseaseDesc: "పంట చిత్రాలను అప్‌లోడ్ చేయండి మరియు AI ద్వారా వ్యాధి గుర్తింపు పొందండి.",
    explore: "అన్వేషించండి →",
    cropDetection: "పంట వ్యాధి గుర్తింపు",
    cropDetectionSub: "పంట చిత్రాన్ని అప్‌లోడ్ చేసి తక్షణ వ్యాధి విశ్లేషణ పొందండి.",
    uploadTitle: "పంట చిత్రాన్ని అప్‌లోడ్ చేయండి",
    dropHere: "ఇక్కడ చిత్రాన్ని వదలండి",
    dropSub: "లేదా బ్రౌజ్ చేయండి · PNG, JPG 10MB వరకు",
    uploadBtn: "పంట చిత్రాన్ని అప్‌లోడ్ చేయండి",
    cropInfo: "పంట సమాచారం",
    cropType: "పంట రకం", selectCrop: "పంట రకం ఎంచుకోండి",
    growthStage: "పెరుగుదల దశ", selectStage: "పెరుగుదల దశ ఎంచుకోండి",
    soilType: "నేల రకం", location: "స్థానం",
    analyzeBtn: "వ్యాధిని విశ్లేషించండి",
    analysisResults: "విశ్లేషణ ఫలితాలు",
    analysisComplete: "విశ్లేషణ పూర్తయింది",
    analysisResultsSub: "చిత్రం మరియు పంట డేటా ఆధారంగా ఫలితాలు",
    diseaseDetected: "వ్యాధి గుర్తించబడింది",
    confidence: "విశ్వాసం",
    recFertilizer: "సిఫార్సు చేసిన ఎరువు",
    recPesticide: "సిఫార్సు చేసిన పురుగు మందు",
    prevTips: "నివారణ చిట్కాలు",
    chemical: "రసాయన పరిష్కారాలు",
    organic: "సేంద్రీయ పరిష్కారాలు",
    preventive: "నివారణ పద్ధతులు",
    budgetTitle: "బడ్జెట్ ఆధారిత ఉత్పత్తులు",
    budgetLow: "తక్కువ బడ్జెట్ ₹150–₹300",
    budgetMed: "మధ్యమ ₹300–₹800",
    budgetHigh: "అధిక ₹800+",
    buyNow: "ఇప్పుడు కొనండి",
    videoGuide: "సేంద్రీయ ఎరువు వీడియో గైడ్",
    chatTitle: "అగ్రీబోట్ సహాయకుడు",
    chatPlaceholder: "పంటలు, వ్యాధులు, ఎరువుల గురించి అడగండి…",
    send: "పంపండి",
    voiceBtn: "🎤",
    lang: "భాష",
    analyzing: "పంట చిత్రాన్ని విశ్లేషిస్తున్నారు…",
    healthy: "ఆరోగ్యకరమైన మొక్క",
    na: "N/A",
  }
};

// ─── Disease Database ──────────────────────────────────────────────────────────
const DISEASES = {
  rice: [
    { name: "Leaf Blight", stage: "Moderate", confidence: 92, fertilizer: "NPK 20-20-20", pesticide: "Mancozeb Spray", tips: ["Ensure proper drainage in the field", "Avoid overwatering the crops", "Use certified and disease-free seeds"] },
    { name: "Blast Disease", stage: "Early", confidence: 87, fertilizer: "Urea + Potash", pesticide: "Tricyclazole 75%", tips: ["Maintain proper spacing between plants", "Apply silicon-based fertilizers", "Monitor field regularly"] },
  ],
  tomato: [
    { name: "Early Blight", stage: "Early", confidence: 89, fertilizer: "Calcium Nitrate", pesticide: "Chlorothalonil Spray", tips: ["Remove infected leaves immediately", "Water at base not leaves", "Rotate crops annually"] },
    { name: "Powdery Mildew", stage: "Moderate", confidence: 84, fertilizer: "NPK 15-15-15", pesticide: "Sulfur-based Fungicide", tips: ["Improve air circulation", "Avoid overhead watering", "Apply neem oil spray"] },
  ],
  wheat: [
    { name: "Rust Disease", stage: "Severe", confidence: 95, fertilizer: "DAP + Zinc Sulphate", pesticide: "Propiconazole 25%", tips: ["Use rust-resistant varieties", "Apply fungicide at early stage", "Maintain field hygiene"] },
    { name: "Powdery Mildew", stage: "Early", confidence: 78, fertilizer: "Ammonium Sulphate", pesticide: "Triadimefon 25%", tips: ["Avoid dense planting", "Apply potassium-rich fertilizers", "Remove infected crop debris"] },
  ],
  corn: [
    { name: "Northern Leaf Blight", stage: "Moderate", confidence: 88, fertilizer: "Nitrogen-rich mix", pesticide: "Azoxystrobin", tips: ["Rotate with non-host crops", "Plant resistant hybrids", "Ensure proper soil drainage"] },
  ],
  cotton: [
    { name: "Bacterial Blight", stage: "Early", confidence: 82, fertilizer: "Potassium Sulphate", pesticide: "Streptomycin Sulphate", tips: ["Use certified seeds", "Avoid irrigation after rain", "Destroy infected plants"] },
  ],
};

const PRODUCTS = {
  low: [
    { name: "Neem Oil Spray", price: "₹180", rating: 4.2, link: "https://www.amazon.in/s?k=neem+oil+spray+agriculture", img: "🌿" },
    { name: "Organic Compost", price: "₹250", rating: 4.5, link: "https://www.flipkart.com/search?q=organic+compost+fertilizer", img: "🌱" },
    { name: "Cow Dung Cake", price: "₹199", rating: 4.0, link: "https://www.amazon.in/s?k=cow+dung+cake+fertilizer", img: "🐄" },
  ],
  medium: [
    { name: "NPK 20-20-20", price: "₹450", rating: 4.6, link: "https://www.amazon.in/s?k=npk+fertilizer+20+20+20", img: "💊" },
    { name: "Mancozeb 75%", price: "₹380", rating: 4.3, link: "https://www.flipkart.com/search?q=mancozeb+fungicide", img: "🧪" },
    { name: "Trichoderma Bio", price: "₹520", rating: 4.7, link: "https://www.amazon.in/s?k=trichoderma+biofungicide", img: "🔬" },
  ],
  high: [
    { name: "Premium NPK Mix", price: "₹1200", rating: 4.8, link: "https://www.amazon.in/s?k=premium+npk+fertilizer", img: "⭐" },
    { name: "Smart Drip Kit", price: "₹2500", rating: 4.9, link: "https://www.flipkart.com/search?q=drip+irrigation+kit", img: "💧" },
    { name: "Propiconazole 25%", price: "₹950", rating: 4.4, link: "https://www.amazon.in/s?k=propiconazole+fungicide", img: "🛡️" },
  ],
};

const DISEASE_VIDEOS = {
  "Leaf Blight": [
    { title: "Leaf Blight Treatment Organic", searchQuery: "rice leaf blight organic treatment india farming" },
    { title: "Neem Oil for Blight", searchQuery: "neem oil spray leaf blight rice crop india" },
    { title: "Blight Prevention Tips", searchQuery: "rice leaf blight prevention organic farming india" },
  ],
  "Blast Disease": [
    { title: "Rice Blast Disease Control", searchQuery: "rice blast disease organic control india farmer" },
    { title: "Natural Blast Treatment", searchQuery: "rice blast natural treatment neem trichoderma india" },
    { title: "Blast Prevention Farming", searchQuery: "rice blast disease prevention tips india farming" },
  ],
  "Early Blight": [
    { title: "Tomato Early Blight Fix", searchQuery: "tomato early blight organic treatment india farming" },
    { title: "Calcium Spray for Blight", searchQuery: "calcium nitrate spray tomato blight india" },
    { title: "Blight Prevention Tips", searchQuery: "tomato early blight prevention organic india" },
  ],
  "Powdery Mildew": [
    { title: "Powdery Mildew Control", searchQuery: "powdery mildew organic control neem oil india farming" },
    { title: "Sulfur Spray Method", searchQuery: "sulfur spray powdery mildew crops india organic" },
    { title: "Mildew Prevention Tips", searchQuery: "powdery mildew prevention tips india farmer" },
  ],
  "Rust Disease": [
    { title: "Wheat Rust Treatment", searchQuery: "wheat rust disease organic treatment india farming" },
    { title: "Natural Rust Control", searchQuery: "wheat rust natural control organic india farmer" },
    { title: "Rust Prevention Tips", searchQuery: "wheat rust disease prevention tips india" },
  ],
  "Northern Leaf Blight": [
    { title: "Corn Blight Treatment", searchQuery: "corn northern leaf blight organic treatment india" },
    { title: "Maize Disease Control", searchQuery: "maize blight disease control organic india farming" },
    { title: "Blight Prevention Corn", searchQuery: "corn leaf blight prevention tips india farmer" },
  ],
  "Bacterial Blight": [
    { title: "Cotton Blight Control", searchQuery: "cotton bacterial blight organic control india farming" },
    { title: "Natural Blight Spray", searchQuery: "bacterial blight natural spray organic india cotton" },
    { title: "Blight Prevention Cotton", searchQuery: "cotton bacterial blight prevention india farmer" },
  ],
  "Healthy Plant": [
    { title: "Organic Fertilizer Guide", searchQuery: "organic fertilizer homemade india farming tips" },
    { title: "Vermicompost Making", searchQuery: "vermicompost fertilizer making india organic farming" },
    { title: "Natural Pest Control", searchQuery: "natural pest control crops india organic farming" },
  ],
};

const CROPS = ["Rice", "Tomato", "Wheat", "Corn", "Cotton"];
const STAGES = ["Seedling", "Vegetative", "Flowering", "Harvesting"];

// ─── Chatbot AI via OpenRouter ─────────────────────────────────────────────────
// ✅ UPDATED: Strict language instructions to prevent mixed language responses
async function askAgriBot(question, lang, retryCount = 0) {
  const langName = lang === "hi" ? "Hindi" : lang === "te" ? "Telugu" : "English";

  const systemPrompt = lang === "te"
    ? `మీరు AgriBot, భారతీయ రైతులకు సహాయం చేసే వ్యవసాయ నిపుణుడు. తప్పనిసరిగా స్వచ్ఛమైన తెలుగులో మాత్రమే సమాధానం ఇవ్వాలి. వేరే భాషలు వాడకండి. సాంకేతిక పదాలు మాత్రమే ఇంగ్లీష్‌లో రాయవచ్చు. 2-3 వాక్యాలలో సమాధానం ఇవ్వండి.`
    : lang === "hi"
    ? `आप AgriBot हैं, भारतीय किसानों के लिए कृषि विशेषज्ञ। केवल शुद्ध हिंदी में जवाब दें। तकनीकी शब्द अंग्रेजी में लिख सकते हैं। 2-3 वाक्यों में जवाब दें।`
    : `You are AgriBot, an agriculture expert for Indian farmers. Answer ONLY in English in 2-3 sentences, practical and farmer-friendly.`;

  const userPrompt = lang === "te"
    ? `తెలుగులో మాత్రమే సమాధానం ఇవ్వండి: ${question}`
    : lang === "hi"
    ? `केवल हिंदी में जवाब दें: ${question}`
    : `Answer in English: ${question}`;

  // ✅ Use Gemini for Telugu (best free multilingual model)
  // ✅ Use OpenRouter for English and Hindi (works fine)
  if (lang === "te") {
    return askGemini(systemPrompt, userPrompt, retryCount);
  } else {
    return askOpenRouter(systemPrompt, userPrompt, lang, retryCount);
  }
}

// ─── Gemini API for Telugu ─────────────────────────────────────────────────────
async function askGemini(systemPrompt, userPrompt, retryCount = 0) {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.REACT_APP_GEMINI_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [{ parts: [{ text: userPrompt }] }],
          generationConfig: { maxOutputTokens: 800 }
        })
      }
    );

    if (res.status === 429) {
      if (retryCount < 3) {
        await new Promise(r => setTimeout(r, (retryCount + 1) * 3000));
        return askGemini(systemPrompt, userPrompt, retryCount + 1);
      }
      return "క్షమించండి, కొంచెం సేపు వేచి మళ్ళీ అడగండి ";
    }

    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text
      || "సమాధానం అందలేదు, మళ్ళీ ప్రయత్నించండి ";

  } catch {
    return "కనెక్షన్ సమస్య వచ్చింది, మళ్ళీ ప్రయత్నించండి ";
  }
}

// ─── OpenRouter API for English and Hindi ─────────────────────────────────────
async function askOpenRouter(systemPrompt, userPrompt, lang, retryCount = 0) {
  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.REACT_APP_OPENROUTER_KEY}`,
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "SAMS AgriBot"
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        max_tokens: 800
      })
    });

    if (res.status === 429) {
      if (retryCount < 3) {
        await new Promise(r => setTimeout(r, (retryCount + 1) * 3000));
        return askOpenRouter(systemPrompt, userPrompt, lang, retryCount + 1);
      }
      return lang === "hi"
        ? "कृपया थोड़ा इंतज़ार करें और फिर पूछें "
        : "Too many requests. Please wait a moment ";
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content
      || (lang === "hi"
        ? "जवाब नहीं मिला, फिर कोशिश करें "
        : "Could not get a response, please try again ");

  } catch {
    return lang === "hi"
      ? "कनेक्शन में समस्या है, फिर कोशिश करें "
      : "Connection issue. Please try again ";
  }
}

// ─── Mock Disease Detection ────────────────────────────────────────────────────
function mockDetectDisease(cropType) {
  const key = cropType.toLowerCase();
  const list = DISEASES[key];
  if (!list || !list.length) return { name: "Healthy Plant", stage: "N/A", confidence: 96, fertilizer: "Standard NPK", pesticide: "None required", tips: ["Maintain regular watering", "Monitor for any symptoms", "Apply preventive sprays monthly"] };
  return list[Math.floor(Math.random() * list.length)];
}

// ─── Voice Speaker Function ────────────────────────────────────────────────────
// ✅ NEW: Separated voice function with 300ms delay fix for Chrome autoplay block
// ─── Voice Speaker Function ────────────────────────────────────────────────────
function speakReply(text, lang, onNoTeluguVoice) {
  if (!("speechSynthesis" in window)) return;

  // Cancel anything currently speaking
  window.speechSynthesis.cancel();

  // ✅ Wait for voices to fully load in Chrome (Chrome loads them lazily)
  const waitForVoicesAndSpeak = () => {
    const voices = window.speechSynthesis.getVoices();

    // If voices not loaded yet, wait and retry
    if (!voices || voices.length === 0) {
      window.speechSynthesis.onvoiceschanged = () => waitForVoicesAndSpeak();
      return;
    }

    const u = new SpeechSynthesisUtterance(text);

    if (lang === "en") {
      const voice =
        voices.find(v => v.name.includes("Google US English")) ||
        voices.find(v => v.name.includes("Samantha")) ||
        voices.find(v => v.name.includes("Karen")) ||
        voices.find(v => v.name.includes("Daniel")) ||
        voices.find(v => v.lang === "en-US") ||
        voices.find(v => v.lang.startsWith("en"));
      if (voice) u.voice = voice;
      u.lang = "en-US";
      u.rate = 0.92;
      u.pitch = 1.1;
      u.volume = 1;

    } else if (lang === "hi") {
      const voice =
        voices.find(v => v.name.includes("Google हिन्दी")) ||
        voices.find(v => v.name.includes("Lekha")) ||
        voices.find(v => v.name.includes("Hindi")) ||
        voices.find(v => v.lang === "hi-IN") ||
        voices.find(v => v.lang.startsWith("hi"));
      if (voice) u.voice = voice;
      u.lang = "hi-IN";
      u.rate = 0.88;
      u.pitch = 1.0;
      u.volume = 1;

    } else if (lang === "te") {
      // Log all voices so we can see exactly what's available
      console.log("All available voices:", voices.map(v => v.name + " - " + v.lang));

      const teluguVoice =
  voices.find(v => v.name === "Geeta (Enhanced)") ||
  voices.find(v => v.name === "Geeta") ||
  voices.find(v => v.lang === "te-IN") ||
  voices.find(v => v.lang.startsWith("te"));

      if (teluguVoice) {
        console.log("Telugu voice found:", teluguVoice.name);
       u.voice = teluguVoice;
u.lang = "te-IN";
u.rate = 0.82;   // slightly slower — clearer
u.pitch = 0.95;  // slightly deeper — more natural
u.volume = 1;
      } else {
        console.log("No Telugu voice found, using fallback");
        // Fallback to any available Indian voice or English
        const fallback =
          voices.find(v => v.lang === "en-IN") ||
          voices.find(v => v.name.includes("Google US English")) ||
          voices.find(v => v.lang === "en-US");
        if (fallback) u.voice = fallback;
        u.lang = "te-IN"; // Still set te-IN so browser tries Telugu
        u.rate = 0.85;
        u.pitch = 1.0;
        u.volume = 1;
        if (onNoTeluguVoice) onNoTeluguVoice();
      }
    }

    // Fix Chrome cutting off voice on long responses
    const keepAlive = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        clearInterval(keepAlive);
        return;
      }
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    }, 10000);

    u.onend = () => clearInterval(keepAlive);
    u.onerror = (e) => {
      console.log("Speech error:", e);
      clearInterval(keepAlive);
    };

    // Small delay for Chrome Mac compatibility
    setTimeout(() => {
      window.speechSynthesis.speak(u);
    }, 200);
  };

  // Start the process with a small initial delay
  setTimeout(waitForVoicesAndSpeak, 100);
}

// ─── Styles ────────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Nunito', sans-serif; background: #f0f7f0; }
  :root {
    --green: #2d9d5f; --green-dark: #1a7a45; --green-light: #e8f5ee;
    --green-bg: #f0faf4; --blue: #3b82f6; --red: #ef4444;
    --orange: #f59e0b; --gray: #6b7280; --card: #ffffff;
    --text: #1a1a2e; --border: #e5e7eb;
  }
  .app { min-height: 100vh; background: linear-gradient(135deg, #f0faf5 0%, #e8f5ee 100%); }
  .navbar { display:flex; align-items:center; justify-content:space-between; padding:14px 20px; background:#fff; box-shadow:0 1px 8px rgba(0,0,0,0.08); position:sticky; top:0; z-index:100; }
  .logo-box { width:44px; height:44px; background:linear-gradient(135deg,#2d9d5f,#1a7a45); border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:22px; cursor:pointer; }
  .menu-btn { background:none; border:none; cursor:pointer; font-size:22px; color:var(--text); }
  .side-menu { position:fixed; top:0; right:-280px; width:280px; height:100vh; background:#fff; box-shadow:-4px 0 20px rgba(0,0,0,0.15); z-index:200; transition:right .3s ease; padding:20px; }
  .side-menu.open { right:0; }
  .menu-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; }
  .close-btn { background:none; border:none; font-size:24px; cursor:pointer; }
  .logout-btn { width:100%; padding:14px; border:1.5px solid var(--red); border-radius:12px; background:#fff; color:var(--red); font-size:16px; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; font-family:inherit; }
  .lang-select { width:100%; padding:12px; border:1.5px solid var(--border); border-radius:12px; font-size:15px; margin-top:16px; font-family:inherit; outline:none; }
  
  /* Auth */
  .auth-page { min-height:100vh; background:linear-gradient(135deg,#e8f5ee 0%,#d4edda 100%); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:24px; position:relative; overflow:hidden; }
  .auth-dot { position:absolute; border-radius:50%; background:var(--green); opacity:0.25; }
  .auth-logo { width:80px; height:80px; background:linear-gradient(135deg,#2d9d5f,#1a7a45); border-radius:22px; display:flex; align-items:center; justify-content:center; font-size:40px; margin-bottom:20px; box-shadow:0 8px 24px rgba(45,157,95,0.35); }
  .auth-title { font-size:26px; font-weight:900; text-align:center; margin-bottom:32px; color:var(--text); }
  .auth-card { background:#fff; border-radius:24px; padding:32px 28px; width:100%; max-width:420px; box-shadow:0 8px 32px rgba(0,0,0,0.08); }
  .auth-card-title { font-size:20px; font-weight:800; text-align:center; margin-bottom:28px; }
  .field-label { font-size:11px; font-weight:800; color:var(--gray); letter-spacing:1px; margin-bottom:8px; display:block; }
  .input-wrap { display:flex; align-items:center; border:1.5px solid var(--border); border-radius:14px; padding:14px 16px; gap:10px; margin-bottom:20px; background:#fafafa; }
  .input-wrap:focus-within { border-color:var(--green); background:#fff; }
  .input-icon { font-size:18px; color:var(--gray); flex-shrink:0; }
  .input-wrap input { border:none; background:none; outline:none; font-size:15px; font-family:inherit; flex:1; color:var(--text); }
  .eye-btn { background:none; border:none; cursor:pointer; font-size:18px; color:var(--gray); }
  .primary-btn { width:100%; padding:16px; background:linear-gradient(135deg,#2d9d5f,#1a7a45); border:none; border-radius:14px; color:#fff; font-size:17px; font-weight:800; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; font-family:inherit; transition:opacity .2s; box-shadow:0 4px 16px rgba(45,157,95,0.4); }
  .primary-btn:hover { opacity:0.9; }
  .primary-btn:disabled { opacity:0.6; cursor:not-allowed; }
  .auth-switch { text-align:center; margin-top:20px; font-size:14px; color:var(--gray); }
  .auth-switch a { color:var(--green); font-weight:700; cursor:pointer; }
  .auth-tagline { margin-top:24px; color:var(--gray); font-size:13px; }
  .error-msg { color:var(--red); font-size:13px; text-align:center; margin-bottom:12px; }

  /* Dashboard */
  .dash-container { padding:20px; max-width:480px; margin:0 auto; }
  .dash-badge { display:inline-flex; align-items:center; gap:6px; background:linear-gradient(135deg,#e8f5ee,#d4edda); border-radius:20px; padding:8px 18px; font-size:12px; font-weight:800; letter-spacing:1.5px; color:var(--green-dark); margin-bottom:20px; }
  .dash-h1 { font-size:30px; font-weight:900; line-height:1.2; margin-bottom:14px; }
  .dash-h1 span { color:var(--green); }
  .dash-sub { color:var(--gray); font-size:15px; line-height:1.6; margin-bottom:28px; text-align:center; }
  .module-card { background:#fff; border-radius:24px; padding:28px 24px; margin-bottom:20px; box-shadow:0 4px 20px rgba(0,0,0,0.06); position:relative; overflow:hidden; }
  .card-corner { position:absolute; top:-20px; right:-20px; width:100px; height:100px; border-radius:50%; opacity:0.15; }
  .card-icon { width:64px; height:64px; border-radius:18px; display:flex; align-items:center; justify-content:center; font-size:30px; margin-bottom:18px; }
  .icon-blue { background:linear-gradient(135deg,#3b82f6,#1d4ed8); }
  .icon-green { background:linear-gradient(135deg,#2d9d5f,#1a7a45); }
  .card-title { font-size:20px; font-weight:800; margin-bottom:10px; }
  .card-desc { color:var(--gray); font-size:14px; line-height:1.6; margin-bottom:18px; }
  .explore-btn { color:var(--green); font-weight:800; font-size:15px; cursor:pointer; background:none; border:none; font-family:inherit; padding:0; }

  /* Detection */
  .page-header { display:flex; align-items:center; gap:14px; padding:20px 20px 0; max-width:480px; margin:0 auto; }
  .page-icon { width:50px; height:50px; background:linear-gradient(135deg,#2d9d5f,#1a7a45); border-radius:14px; display:flex; align-items:center; justify-content:center; font-size:24px; }
  .page-title { font-size:22px; font-weight:900; }
  .page-sub { color:var(--gray); font-size:13px; margin-top:4px; }
  .section-card { background:#fff; border-radius:24px; padding:24px; margin:16px 20px; max-width:440px; margin-left:auto; margin-right:auto; box-shadow:0 4px 20px rgba(0,0,0,0.06); }
  .section-title { font-size:18px; font-weight:800; margin-bottom:18px; }
  .drop-zone { border:2px dashed #d1d5db; border-radius:18px; padding:40px 20px; text-align:center; cursor:pointer; transition:all .2s; margin-bottom:18px; }
  .drop-zone:hover, .drop-zone.drag { border-color:var(--green); background:var(--green-light); }
  .drop-icon { width:60px; height:60px; background:#f3f4f6; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 14px; font-size:24px; }
  .drop-text { font-size:16px; font-weight:700; margin-bottom:6px; }
  .drop-sub { font-size:13px; color:var(--gray); }
  .preview-img { width:100%; border-radius:14px; margin-bottom:16px; max-height:200px; object-fit:cover; }
  .field-group { margin-bottom:18px; }
  .select-wrap { position:relative; }
  .select-wrap select { width:100%; padding:14px 16px; border:1.5px solid var(--border); border-radius:14px; font-size:15px; font-family:inherit; outline:none; appearance:none; background:#fafafa; color:var(--text); }
  .select-wrap select:focus { border-color:var(--green); }
  .select-arrow { position:absolute; right:14px; top:50%; transform:translateY(-50%); pointer-events:none; color:var(--gray); }
  .text-input { width:100%; padding:14px 16px; border:1.5px solid var(--border); border-radius:14px; font-size:15px; font-family:inherit; outline:none; background:#fafafa; }
  .text-input:focus { border-color:var(--green); }

  /* Results */
  .result-header { display:flex; align-items:center; gap:12px; margin-bottom:18px; }
  .result-check { width:44px; height:44px; background:var(--green-light); border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:22px; }
  .disease-card { background:#fff0f0; border-radius:18px; padding:20px; margin-bottom:14px; border:1px solid #fecaca; }
  .disease-label { color:var(--red); font-size:13px; font-weight:800; display:flex; align-items:center; gap:6px; margin-bottom:8px; }
  .disease-name { font-size:26px; font-weight:900; color:#dc2626; margin-bottom:10px; }
  .confidence-badge { background:#fecaca; color:#dc2626; padding:4px 12px; border-radius:20px; font-size:13px; font-weight:700; display:inline-flex; align-items:center; gap:4px; }
  .fert-card { background:#e8f5ee; border-radius:18px; padding:20px; margin-bottom:14px; border:1px solid #bbf7d0; }
  .fert-label { color:var(--green-dark); font-size:13px; font-weight:800; display:flex; align-items:center; gap:6px; margin-bottom:8px; }
  .fert-name { font-size:22px; font-weight:900; color:var(--green-dark); margin-bottom:4px; }
  .pest-card { background:#fffbeb; border-radius:18px; padding:20px; margin-bottom:14px; border:1px solid #fde68a; }
  .pest-label { color:#b45309; font-size:13px; font-weight:800; display:flex; align-items:center; gap:6px; margin-bottom:8px; }
  .pest-name { font-size:22px; font-weight:900; color:#92400e; }
  .tips-card { background:#fff; border-radius:18px; padding:20px; border:1px solid var(--border); }
  .tip-item { display:flex; align-items:flex-start; gap:12px; margin-bottom:12px; }
  .tip-num { width:28px; height:28px; background:var(--green); border-radius:50%; color:#fff; font-size:13px; font-weight:800; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .tip-text { font-size:14px; color:var(--gray); padding-top:4px; }

  /* Products */
  .budget-tabs { display:flex; gap:10px; margin-bottom:20px; flex-wrap:wrap; }
  .budget-tab { padding:8px 14px; border-radius:20px; border:1.5px solid var(--border); background:#fff; font-size:13px; font-weight:700; cursor:pointer; font-family:inherit; transition:all .2s; }
  .budget-tab.active { background:var(--green); color:#fff; border-color:var(--green); }
  .product-card { background:#fff; border-radius:18px; padding:18px; display:flex; align-items:center; gap:14px; margin-bottom:12px; box-shadow:0 2px 10px rgba(0,0,0,0.05); }
  .product-emoji { font-size:36px; width:60px; height:60px; background:var(--green-light); border-radius:14px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .product-info { flex:1; }
  .product-name { font-size:15px; font-weight:800; margin-bottom:4px; }
  .product-price { font-size:17px; font-weight:900; color:var(--green); }
  .product-rating { font-size:12px; color:var(--orange); }
  .buy-btn { background:var(--green); color:#fff; border:none; border-radius:10px; padding:10px 16px; font-size:13px; font-weight:800; cursor:pointer; font-family:inherit; white-space:nowrap; }

  /* Video */
  .video-container { border-radius:18px; overflow:hidden; margin-bottom:14px; }
  .video-container iframe { width:100%; height:220px; border:none; display:block; }
  .video-tabs { display:flex; gap:8px; margin-bottom:14px; overflow-x:auto; }
  .video-tab { padding:8px 14px; border-radius:20px; border:1.5px solid var(--border); background:#fff; font-size:12px; font-weight:700; cursor:pointer; white-space:nowrap; font-family:inherit; }
  .video-tab.active { background:var(--green); color:#fff; border-color:var(--green); }

  /* Chatbot */
  .chat-fab { position:fixed; bottom:24px; right:24px; width:56px; height:56px; background:linear-gradient(135deg,#2d9d5f,#1a7a45); border-radius:50%; border:none; cursor:pointer; font-size:24px; box-shadow:0 4px 20px rgba(45,157,95,0.5); z-index:150; display:flex; align-items:center; justify-content:center; color:#fff; }
  .chat-window { position:fixed; bottom:90px; right:16px; width:320px; max-height:480px; background:#fff; border-radius:20px; box-shadow:0 8px 40px rgba(0,0,0,0.18); display:flex; flex-direction:column; z-index:150; overflow:hidden; }
  .chat-header { background:linear-gradient(135deg,#2d9d5f,#1a7a45); padding:16px 18px; color:#fff; }
  .chat-title { font-size:16px; font-weight:800; }
  .chat-subtitle { font-size:12px; opacity:0.8; }
  .chat-messages { flex:1; overflow-y:auto; padding:14px; display:flex; flex-direction:column; gap:10px; max-height:300px; }
  .msg { max-width:85%; padding:10px 14px; border-radius:14px; font-size:13px; line-height:1.5; }
  .msg.bot { background:var(--green-light); align-self:flex-start; color:var(--text); }
  .msg.user { background:var(--green); color:#fff; align-self:flex-end; }
  .chat-input-row { display:flex; gap:8px; padding:12px; border-top:1px solid var(--border); }
  .chat-input { flex:1; padding:10px 14px; border:1.5px solid var(--border); border-radius:12px; font-size:13px; font-family:inherit; outline:none; }
  .chat-send { background:var(--green); color:#fff; border:none; border-radius:12px; padding:10px 14px; cursor:pointer; font-size:16px; }
  .voice-btn { background:#f3f4f6; border:none; border-radius:12px; padding:10px; cursor:pointer; font-size:16px; }
  .voice-btn.listening { background:#fecaca; animation:pulse 1s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }

  /* Loading */
  .loading-overlay { position:fixed; inset:0; background:rgba(255,255,255,0.9); display:flex; flex-direction:column; align-items:center; justify-content:center; z-index:300; }
  .spinner { width:60px; height:60px; border:4px solid #e8f5ee; border-top-color:var(--green); border-radius:50%; animation:spin 1s linear infinite; margin-bottom:16px; }
  @keyframes spin { to { transform:rotate(360deg); } }
  .loading-text { font-size:16px; font-weight:700; color:var(--green-dark); }

  /* Nav tabs */
  .bottom-nav { position:fixed; bottom:0; left:0; right:0; background:#fff; border-top:1px solid var(--border); display:flex; justify-content:space-around; padding:8px 0 16px; z-index:99; }
  .nav-item { display:flex; flex-direction:column; align-items:center; gap:4px; font-size:11px; font-weight:700; color:var(--gray); cursor:pointer; padding:4px 16px; }
  .nav-item.active { color:var(--green); }
  .nav-icon { font-size:22px; }

  .page-wrapper { padding-bottom:80px; }
  .progress-bar { height:4px; background:var(--green-light); border-radius:2px; overflow:hidden; margin-bottom:16px; }
  .progress-fill { height:100%; background:var(--green); border-radius:2px; transition:width .3s; }
  .success-toast { position:fixed; top:80px; left:50%; transform:translateX(-50%); background:var(--green); color:#fff; padding:12px 24px; border-radius:12px; font-weight:700; z-index:400; font-size:14px; animation:fadeInOut 3s ease forwards; }
  @keyframes fadeInOut { 0%{opacity:0;transform:translateX(-50%) translateY(-10px)} 15%{opacity:1;transform:translateX(-50%) translateY(0)} 85%{opacity:1} 100%{opacity:0} }

  @media(max-width:480px) { .chat-window{right:8px; width:calc(100vw - 16px);} }
`;

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("en");
  const t = T[lang];
  const [screen, setScreen] = useState("login");
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Auth state
  const [authForm, setAuthForm] = useState({ email: "", password: "", name: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [authErr, setAuthErr] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Detection state
  const [image, setImage] = useState(null);
  const [cropForm, setCropForm] = useState({ cropType: "", growthStage: "", soilType: "", location: "" });
  const [drag, setDrag] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [budget, setBudget] = useState("low");
  const [videoIdx, setVideoIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  // Chat state
  const [chatMsgs, setChatMsgs] = useState([{ role: "bot", text: "Hello! I'm AgriBot 🌱 Ask me about crop diseases, fertilizers, or farming tips!" }]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const chatEndRef = useRef(null);
  const fileRef = useRef(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const handleLogin = async () => {
    setAuthErr("");
    if (!authForm.email || !authForm.password) { setAuthErr("Please fill all fields"); return; }
    if (!authForm.email.includes("@")) { setAuthErr("Invalid email"); return; }
    setAuthLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setUser({ name: authForm.email.split("@")[0], email: authForm.email });
    setScreen("dashboard");
    setAuthLoading(false);
    showToast("Welcome back! 🌾");
  };

  const handleSignup = async () => {
    setAuthErr("");
    if (!authForm.name || !authForm.email || !authForm.password) { setAuthErr("Please fill all fields"); return; }
    if (authForm.password.length < 6) { setAuthErr("Password must be at least 6 characters"); return; }
    setAuthLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setUser({ name: authForm.name, email: authForm.email });
    setScreen("dashboard");
    setAuthLoading(false);
    showToast("Account created! Welcome 🌱");
  };

  const handleLogout = () => { setUser(null); setScreen("login"); setMenuOpen(false); setResults(null); setImage(null); };

  const handleFile = (file) => {
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) { showToast("Only JPG/PNG allowed"); return; }
    if (file.size > 10 * 1024 * 1024) { showToast("File too large (max 10MB)"); return; }
    const url = URL.createObjectURL(file);
    setImage(url);
    setProgress(30);
    showToast("Image uploaded ✓");
  };

  const handleAnalyze = async () => {
    if (!image) { showToast("Please upload an image first"); return; }
    if (!cropForm.cropType) { showToast("Please select a crop type"); return; }
    setAnalyzing(true);
    setProgress(0);
    for (let i = 10; i <= 90; i += 10) {
      await new Promise(r => setTimeout(r, 250));
      setProgress(i);
    }
    const result = mockDetectDisease(cropForm.cropType);
    setResults(result);
    setProgress(100);
    setAnalyzing(false);
    setScreen("results");
    showToast("Analysis complete! 🔬");
  };

  // ✅ UPDATED sendChat — uses new speakReply function, voice works reliably now
  const sendChat = async (text) => {
    const msg = text || chatInput;
    if (!msg.trim()) return;
    setChatInput("");
    setChatMsgs(m => [...m, { role: "user", text: msg }]);
    setChatLoading(true);
    try {
      // Wait 2 seconds before calling API to avoid rate limit
await new Promise(r => setTimeout(r, 2000));
const reply = await askAgriBot(msg, lang);
      setChatMsgs(m => [...m, { role: "bot", text: reply }]);

      // ✅ Call speakReply — handles all 3 languages with 300ms delay fix
      speakReply(reply, lang, () => {
        showToast("Telugu voice not available on this device 🔇");
      });

    } catch {
      setChatMsgs(m => [...m, { role: "bot", text: "Sorry, I couldn't connect right now. Please try again." }]);
    }
    setChatLoading(false);
  };

  const startVoice = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) { showToast("Voice not supported in this browser"); return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = lang === "hi" ? "hi-IN" : lang === "te" ? "te-IN" : "en-US";
    rec.onstart = () => setListening(true);
    rec.onresult = (e) => { const t = e.results[0][0].transcript; sendChat(t); };
    rec.onend = () => setListening(false);
    rec.start();
  };

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMsgs]);

  return (
    <>
      <style>{styles}</style>
      {toast && <div className="success-toast">{toast}</div>}
      {analyzing && (
        <div className="loading-overlay">
          <div className="spinner" />
          <div className="loading-text">{t.analyzing}</div>
        </div>
      )}

      {/* AUTH PAGES */}
      {(screen === "login" || screen === "signup") && (
        <div className="auth-page">
          <div className="auth-dot" style={{width:12,height:12,top:"18%",left:"22%"}} />
          <div className="auth-dot" style={{width:8,height:8,top:"30%",right:"18%"}} />
          <div className="auth-dot" style={{width:16,height:16,bottom:"20%",right:"30%"}} />
          <div className="auth-logo">🌿</div>
          <div className="auth-title">{t.appName}</div>
          <div className="auth-card">
            <div className="auth-card-title">{screen === "login" ? t.loginTitle : t.signup}</div>
            {authErr && <div className="error-msg">{authErr}</div>}
            {screen === "signup" && (
              <>
                <label className="field-label">NAME</label>
                <div className="input-wrap">
                  <span className="input-icon">👤</span>
                  <input placeholder="Your full name" value={authForm.name} onChange={e => setAuthForm(f => ({...f, name: e.target.value}))} />
                </div>
              </>
            )}
            <label className="field-label">{t.email}</label>
            <div className="input-wrap">
              <span className="input-icon">✉️</span>
              <input type="email" placeholder="your@email.com" value={authForm.email} onChange={e => setAuthForm(f => ({...f, email: e.target.value}))} />
            </div>
            <label className="field-label">{t.password}</label>
            <div className="input-wrap">
              <span className="input-icon">🔒</span>
              <input type={showPwd ? "text" : "password"} placeholder="••••••" value={authForm.password} onChange={e => setAuthForm(f => ({...f, password: e.target.value}))} onKeyDown={e => e.key==="Enter" && (screen==="login"?handleLogin():handleSignup())} />
              <button className="eye-btn" onClick={() => setShowPwd(p => !p)}>{showPwd ? "🙈" : "👁️"}</button>
            </div>
            <button className="primary-btn" onClick={screen === "login" ? handleLogin : handleSignup} disabled={authLoading}>
              {authLoading ? "⏳" : (screen === "login" ? t.login : t.signup)} {!authLoading && "→"}
            </button>
            <div className="auth-switch">
              {screen === "login" ? t.noAccount : t.haveAccount}{" "}
              <a onClick={() => { setScreen(screen === "login" ? "signup" : "login"); setAuthErr(""); }}>{screen === "login" ? t.signup : t.login}</a>
            </div>
          </div>
          <div className="auth-tagline">{t.tagline}</div>
          <div style={{marginTop:12}}>
            <select className="lang-select" style={{maxWidth:200}} value={lang} onChange={e => setLang(e.target.value)}>
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="te">తెలుగు</option>
            </select>
          </div>
        </div>
      )}

      {/* LOGGED-IN SHELL */}
      {screen !== "login" && screen !== "signup" && (
        <div className="app">
          {/* Navbar */}
          <div className="navbar">
            <div className="logo-box" onClick={() => setScreen("dashboard")}>🌿</div>
            <span style={{fontWeight:800,fontSize:14,color:"var(--green-dark)"}}>SAMS</span>
            <button className="menu-btn" onClick={() => setMenuOpen(true)}>☰</button>
          </div>

          {/* Side Menu */}
          <div className={`side-menu ${menuOpen ? "open" : ""}`}>
            <div className="menu-header">
              <div className="logo-box" style={{width:36,height:36,fontSize:18}}>🌿</div>
              <button className="close-btn" onClick={() => setMenuOpen(false)}>✕</button>
            </div>
            <div style={{marginBottom:8,fontSize:14,color:"var(--gray)"}}>👤 {user?.name}</div>
            <button className="logout-btn" onClick={handleLogout}>→ {t.logout}</button>
            <select className="lang-select" value={lang} onChange={e => { setLang(e.target.value); setMenuOpen(false); }}>
              <option value="en">🌐 English</option>
              <option value="hi">🇮🇳 हिंदी</option>
              <option value="te">🌺 తెలుగు</option>
            </select>
          </div>
          {menuOpen && <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.3)",zIndex:199}} onClick={() => setMenuOpen(false)} />}

          <div className="page-wrapper">

            {/* DASHBOARD */}
            {screen === "dashboard" && (
              <div className="dash-container" style={{textAlign:"center",paddingTop:28}}>
                <div className="dash-badge">🌱 {t.dashboard}</div>
                <h1 className="dash-h1">{t.welcomeTitle} <span>{t.welcomeGreen}</span></h1>
                <p className="dash-sub">{t.welcomeSub}</p>

                <div className="module-card" style={{textAlign:"left"}}>
                  <div className="card-corner" style={{background:"#3b82f6"}} />
                  <div className="card-icon icon-blue">💧</div>
                  <div className="card-title">{t.irrigation}</div>
                  <div className="card-desc">{t.irrigationDesc}</div>
                  <button className="explore-btn" onClick={() => showToast("Irrigation module coming soon!")}>{t.explore}</button>
                </div>

                <div className="module-card" style={{textAlign:"left"}}>
                  <div className="card-corner" style={{background:"#2d9d5f"}} />
                  <div className="card-icon icon-green">🌿</div>
                  <div className="card-title">{t.disease}</div>
                  <div className="card-desc">{t.diseaseDesc}</div>
                  <button className="explore-btn" onClick={() => { setScreen("detect"); setResults(null); setImage(null); setCropForm({cropType:"",growthStage:"",soilType:"",location:""}); }}>{t.explore}</button>
                </div>
              </div>
            )}

            {/* DETECT PAGE */}
            {screen === "detect" && (
              <>
                <div className="page-header">
                  <div className="page-icon">🌿</div>
                  <div>
                    <div className="page-title">{t.cropDetection}</div>
                    <div className="page-sub">{t.cropDetectionSub}</div>
                  </div>
                </div>

                <div className="section-card">
                  <div className="section-title">{t.uploadTitle}</div>
                  {progress > 0 && progress < 100 && <div className="progress-bar"><div className="progress-fill" style={{width:`${progress}%`}} /></div>}
                  {image ? (
                    <>
                      <img src={image} alt="crop" className="preview-img" />
                      <button className="primary-btn" style={{background:"#f3f4f6",color:"var(--text)",boxShadow:"none"}} onClick={() => { setImage(null); setProgress(0); }}>✕ Remove Image</button>
                    </>
                  ) : (
                    <div
                      className={`drop-zone ${drag ? "drag" : ""}`}
                      onClick={() => fileRef.current?.click()}
                      onDragOver={e => { e.preventDefault(); setDrag(true); }}
                      onDragLeave={() => setDrag(false)}
                      onDrop={e => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]); }}
                    >
                      <div className="drop-icon">⬆️</div>
                      <div className="drop-text">{t.dropHere}</div>
                      <div className="drop-sub">{t.dropSub}</div>
                      <input ref={fileRef} type="file" accept="image/jpeg,image/png" style={{display:"none"}} onChange={e => handleFile(e.target.files[0])} />
                    </div>
                  )}
                  <button className="primary-btn" onClick={() => fileRef.current?.click()}>⬆️ {t.uploadBtn}</button>
                </div>

                <div className="section-card">
                  <div className="section-title">{t.cropInfo}</div>
                  <div className="field-group">
                    <label className="field-label">{t.cropType}</label>
                    <div className="select-wrap">
                      <select value={cropForm.cropType} onChange={e => setCropForm(f => ({...f, cropType: e.target.value}))}>
                        <option value="">{t.selectCrop}</option>
                        {CROPS.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <span className="select-arrow">▾</span>
                    </div>
                  </div>
                  <div className="field-group">
                    <label className="field-label">{t.growthStage}</label>
                    <div className="select-wrap">
                      <select value={cropForm.growthStage} onChange={e => setCropForm(f => ({...f, growthStage: e.target.value}))}>
                        <option value="">{t.selectStage}</option>
                        {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <span className="select-arrow">▾</span>
                    </div>
                  </div>
                  <div className="field-group">
                    <label className="field-label">{t.soilType}</label>
                    <input className="text-input" placeholder="e.g. Loamy, Clay, Sandy" value={cropForm.soilType} onChange={e => setCropForm(f => ({...f, soilType: e.target.value}))} />
                  </div>
                  <div className="field-group">
                    <label className="field-label">{t.location}</label>
                    <input className="text-input" placeholder="e.g. Hyderabad, AP" value={cropForm.location} onChange={e => setCropForm(f => ({...f, location: e.target.value}))} />
                  </div>
                </div>

                <div style={{padding:"0 20px 20px",maxWidth:440,margin:"0 auto"}}>
                  <button className="primary-btn" onClick={handleAnalyze}>🔬 {t.analyzeBtn}</button>
                </div>
              </>
            )}

            {/* RESULTS PAGE */}
            {screen === "results" && results && (
              <>
                <div className="section-card" style={{marginTop:20}}>
                  <div className="section-title">{t.analysisResults}</div>
                  <div className="result-header">
                    <div className="result-check">✅</div>
                    <div>
                      <div style={{fontWeight:800,fontSize:16}}>{t.analysisComplete}</div>
                      <div style={{fontSize:13,color:"var(--gray)"}}>{t.analysisResultsSub}</div>
                    </div>
                  </div>

                  {results.name === "Healthy Plant" ? (
                    <div className="fert-card">
                      <div className="fert-label">✅ {t.healthy}</div>
                      <div className="fert-name">Your crop looks healthy!</div>
                      <div style={{fontSize:13,color:"var(--green-dark)"}}>Keep monitoring regularly</div>
                    </div>
                  ) : (
                    <div className="disease-card">
                      <div className="disease-label">⚠️ {t.diseaseDetected}</div>
                      <div className="disease-name">{results.name}</div>
                      <div style={{marginBottom:8,fontSize:13,color:"#dc2626"}}>Stage: <strong>{results.stage}</strong></div>
                      <span className="confidence-badge">↗ {results.confidence}% {t.confidence}</span>
                    </div>
                  )}

                  <div className="fert-card">
                    <div className="fert-label">🌿 {t.recFertilizer}</div>
                    <div className="fert-name">{results.fertilizer}</div>
                    <div style={{fontSize:13,color:"var(--green-dark)"}}>Balanced nutrient formula</div>
                  </div>

                  <div className="pest-card">
                    <div className="pest-label">🐛 {t.recPesticide}</div>
                    <div className="pest-name">{results.pesticide}</div>
                  </div>

                  <div className="tips-card">
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
                      <span>🛡️</span><strong>{t.prevTips}</strong>
                    </div>
                    {results.tips.map((tip, i) => (
                      <div className="tip-item" key={i}>
                        <div className="tip-num">{i+1}</div>
                        <div className="tip-text">{tip}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Budget Products */}
                <div className="section-card">
                  <div className="section-title">💰 {t.budgetTitle}</div>
                  <div className="budget-tabs">
                    {["low","medium","high"].map(b => (
                      <button key={b} className={`budget-tab ${budget===b?"active":""}`} onClick={() => setBudget(b)}>
                        {b === "low" ? t.budgetLow : b === "medium" ? t.budgetMed : t.budgetHigh}
                      </button>
                    ))}
                  </div>
                  {PRODUCTS[budget === "medium" ? "medium" : budget].map((p, i) => (
                    <div className="product-card" key={i}>
                      <div className="product-emoji">{p.img}</div>
                      <div className="product-info">
                        <div className="product-name">{p.name}</div>
                        <div className="product-rating">{"★".repeat(Math.floor(p.rating))} {p.rating}</div>
                        <div className="product-price">{p.price}</div>
                      </div>
                      <button className="buy-btn" onClick={() => window.open(p.link, "_blank")}>{t.buyNow}</button>
                    </div>
                  ))}
                </div>

                {/* Video Guide */}
                {/* Video Guide */}
{/* Video Guide — changes based on detected disease */}
<div className="section-card">
  <div className="section-title">📹 {t.videoGuide}</div>
  <div style={{
    background:"#fff3f3",
    borderRadius:12,
    padding:"10px 14px",
    marginBottom:14,
    fontSize:13,
    color:"#dc2626",
    fontWeight:700,
    display:"flex",
    alignItems:"center",
    gap:6
  }}>
    🎯 Videos for: {results.name}
  </div>
  <div className="video-tabs">
    {(DISEASE_VIDEOS[results.name] || DISEASE_VIDEOS["Healthy Plant"]).map((v, i) => (
      <button
        key={i}
        className={`video-tab ${videoIdx===i?"active":""}`}
        onClick={() => setVideoIdx(i)}
      >
        {v.title.split(" ").slice(0,2).join(" ")}
      </button>
    ))}
  </div>

  <div
    style={{
      background:"linear-gradient(135deg,#1a1a2e,#16213e)",
      borderRadius:18,
      overflow:"hidden",
      marginBottom:14,
      height:220,
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      justifyContent:"center",
      cursor:"pointer",
      gap:12,
      border:"2px solid #ff0000"
    }}
    onClick={() => {
  const videos = DISEASE_VIDEOS[results.name] || DISEASE_VIDEOS["Healthy Plant"];
  const baseQuery = videos[videoIdx].searchQuery;

  // Add language keyword so YouTube shows videos in user's language
  const langSuffix = lang === "hi"
    ? " हिंदी में जानकारी खेती"
    : lang === "te"
    ? " తెలుగు వ్యవసాయం సేంద్రీయ"
    : "";

  window.open(
    `https://www.youtube.com/results?search_query=${encodeURIComponent(baseQuery + langSuffix)}`,
    "_blank"
  );
}}
  >
    <div style={{fontSize:52}}>▶️</div>
    <div style={{color:"#fff",fontWeight:800,fontSize:15,textAlign:"center",padding:"0 20px"}}>
      {(DISEASE_VIDEOS[results.name] || DISEASE_VIDEOS["Healthy Plant"])[videoIdx].title}
    </div>
    <div style={{
      background:"#ff0000",
      color:"#fff",
      padding:"10px 24px",
      borderRadius:20,
      fontWeight:800,
      fontSize:14,
      display:"flex",
      alignItems:"center",
      gap:8
    }}>
      ▶ Watch on YouTube
    </div>
  </div>
  <div style={{fontSize:13,color:"var(--gray)",textAlign:"center"}}>
  🔍 {lang === "hi" 
    ? `हिंदी में ${results.name} के वीडियो देखें` 
    : lang === "te" 
    ? `తెలుగులో ${results.name} వీడియోలు చూడండి`
    : `Tap to find videos specifically for ${results.name}`}
</div>
</div>
<div style={{padding:"0 20px 20px",maxWidth:440,margin:"0 auto"}}>
                  <button className="primary-btn" style={{background:"#f3f4f6",color:"var(--text)",boxShadow:"none"}} onClick={() => setScreen("detect")}>← Analyze Another Crop</button>
                </div>
              </>
            )}
          </div>

          {/* Bottom Nav */}
          <div className="bottom-nav">
            <div className={`nav-item ${screen==="dashboard"?"active":""}`} onClick={() => setScreen("dashboard")}>
              <span className="nav-icon">🏠</span>Home
            </div>
            <div className={`nav-item ${screen==="detect"||screen==="results"?"active":""}`} onClick={() => { setScreen("detect"); setResults(null); setImage(null); }}>
              <span className="nav-icon">🌿</span>Detect
            </div>
            <div className="nav-item" onClick={() => setChatOpen(c => !c)}>
              <span className="nav-icon">💬</span>AgriBot
            </div>
          </div>

          {/* Chatbot FAB */}
          <button className="chat-fab" onClick={() => setChatOpen(c => !c)}>💬</button>

          {/* Chat Window */}
          {chatOpen && (
            <div className="chat-window">
              <div className="chat-header">
                <div className="chat-title">🌱 {t.chatTitle}</div>
                <div className="chat-subtitle">AI-Powered Farming Assistant</div>
              </div>
              <div className="chat-messages">
                {chatMsgs.map((m, i) => (
                  <div key={i} className={`msg ${m.role}`}>{m.text}</div>
                ))}
                {chatLoading && <div className="msg bot">⏳ Thinking…</div>}
                <div ref={chatEndRef} />
              </div>
              <div className="chat-input-row">
                <button className={`voice-btn ${listening?"listening":""}`} onClick={startVoice}>{t.voiceBtn}</button>
                <input
                  className="chat-input"
                  placeholder={t.chatPlaceholder}
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  onKeyDown={e => e.key==="Enter" && sendChat()}
                />
                <button className="chat-send" onClick={() => sendChat()}>➤</button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
