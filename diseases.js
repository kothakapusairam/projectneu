const diseaseDatabase = [
  {
    id: "rice_blast",
    name: "Rice Blast",
    scientificName: "Magnaporthe oryzae",
    type: "fungal",
    affectedCrops: ["rice", "wheat"],
    keywords: ["rice", "blast", "leaf", "spot", "brown"],
    severity: "high",
    description: "Rice blast is one of the most destructive diseases of rice worldwide, caused by the fungus Magnaporthe oryzae. It can infect all above-ground parts of the rice plant.",
    scientificDescription: "The pathogen produces conidia that germinate and penetrate host tissue via appressoria. The disease cycle involves asexual reproduction through conidia dispersed by wind.",
    causes: ["High humidity (>90%)", "Temperature between 24-28°C", "Excessive nitrogen fertilization", "Dense planting"],
    symptoms: ["Diamond-shaped lesions on leaves", "Gray centers with brown borders", "Neck rot causing white panicles", "Collar rot at leaf base"],
    spread: "Spreads through wind-borne spores, infected seeds, and water splashing",
    stages: [
      { stage: 1, name: "Initial Infection", description: "Small water-soaked spots appear on leaves" },
      { stage: 2, name: "Lesion Development", description: "Spots enlarge to diamond shape with gray centers" },
      { stage: 3, name: "Sporulation", description: "Lesions produce spores, spreading to other plants" },
      { stage: 4, name: "Severe Damage", description: "Neck rot and panicle blast causing yield loss" }
    ],
    treatments: {
      chemical: ["Tricyclazole 75% WP @ 0.6g/L", "Isoprothiolane 40% EC @ 1.5ml/L", "Carbendazim 50% WP @ 1g/L"],
      organic: ["Neem oil spray (3%)", "Trichoderma viride application", "Pseudomonas fluorescens"],
      fertilizers: ["Reduce nitrogen application", "Apply potassium @ 60 kg/ha", "Silicon-based fertilizers"],
      preventive: ["Use resistant varieties", "Treat seeds with fungicide", "Maintain proper spacing", "Avoid excess nitrogen"],
      treatmentPlan: [
        "Day 1-3: Remove and destroy infected plant parts",
        "Day 3-5: Apply fungicide spray (Tricyclazole)",
        "Day 7: Second spray if infection persists",
        "Day 14: Monitor and apply preventive spray",
        "Ongoing: Maintain field hygiene"
      ]
    },
    climate: {
      favorable: ["Temperature 24-28°C", "Relative humidity >90%", "Frequent rainfall", "Cloudy weather"],
      unfavorable: ["Temperature >35°C or <15°C", "Low humidity <60%", "Dry sunny weather"],
      recovery: ["Maintain proper drainage", "Ensure good air circulation", "Avoid overhead irrigation"]
    },
    marketplace: [
      { name: "Tricyclazole Fungicide", platform: "BigHaat", url: "https://www.bighaat.com", price: "₹280-350/100g", type: "pesticide" },
      { name: "Neem Oil Organic", platform: "AgroStar", url: "https://www.agrostar.in", price: "₹150-200/L", type: "organic" },
      { name: "Potassium Fertilizer", platform: "Krishiseva", url: "https://www.krishiseva.com", price: "₹400-500/kg", type: "fertilizer" }
    ]
  },
  {
    id: "tomato_blight",
    name: "Tomato Early Blight",
    scientificName: "Alternaria solani",
    type: "fungal",
    affectedCrops: ["tomato", "potato", "eggplant"],
    keywords: ["tomato", "blight", "brown", "spot", "leaf", "dark"],
    severity: "medium",
    description: "Early blight is a common fungal disease affecting tomatoes and potatoes, causing significant yield losses if not managed properly.",
    scientificDescription: "Caused by Alternaria solani, the fungus overwinters in infected plant debris. Conidia are dispersed by wind and rain splash.",
    causes: ["Warm temperatures (24-29°C)", "High humidity", "Wet foliage", "Poor air circulation", "Stressed plants"],
    symptoms: ["Dark brown spots with concentric rings (target pattern)", "Yellow halo around lesions", "Lower leaves affected first", "Stem lesions near soil line"],
    spread: "Wind, rain splash, contaminated tools, infected transplants",
    stages: [
      { stage: 1, name: "Early Spots", description: "Small dark spots on older lower leaves" },
      { stage: 2, name: "Target Pattern", description: "Spots develop concentric rings" },
      { stage: 3, name: "Leaf Yellowing", description: "Surrounding tissue turns yellow" },
      { stage: 4, name: "Defoliation", description: "Severe leaf drop reducing yield" }
    ],
    treatments: {
      chemical: ["Mancozeb 75% WP @ 2.5g/L", "Chlorothalonil 75% WP @ 2g/L", "Azoxystrobin 23% SC @ 1ml/L"],
      organic: ["Copper-based fungicide", "Baking soda solution (1 tbsp/gallon)", "Compost tea spray"],
      fertilizers: ["Balanced NPK 19:19:19", "Calcium nitrate @ 2g/L", "Boron supplementation"],
      preventive: ["Crop rotation (3 years)", "Remove infected debris", "Stake plants for air flow", "Mulching"],
      treatmentPlan: [
        "Immediately: Remove all infected leaves",
        "Day 1: Apply Mancozeb spray",
        "Day 7: Repeat fungicide application",
        "Day 14: Switch to different fungicide",
        "Weekly: Monitor and maintain spray schedule"
      ]
    },
    climate: {
      favorable: ["Temperature 24-29°C", "Humidity >80%", "Dew formation", "Alternating wet/dry periods"],
      unfavorable: ["Temperature <10°C or >35°C", "Low humidity", "Dry conditions"],
      recovery: ["Improve drainage", "Prune for air circulation", "Drip irrigation instead of overhead"]
    },
    marketplace: [
      { name: "Mancozeb Fungicide", platform: "BigHaat", url: "https://www.bighaat.com", price: "₹180-220/250g", type: "pesticide" },
      { name: "Copper Fungicide Organic", platform: "AgroStar", url: "https://www.agrostar.in", price: "₹200-250/500g", type: "organic" },
      { name: "Calcium Nitrate", platform: "Iffco eBazar", url: "https://www.iffcobazar.in", price: "₹350-400/kg", type: "fertilizer" }
    ]
  },
  {
    id: "powdery_mildew",
    name: "Powdery Mildew",
    scientificName: "Erysiphe cichoracearum",
    type: "fungal",
    affectedCrops: ["wheat", "cucumber", "squash", "grapes", "roses"],
    keywords: ["white", "powder", "mildew", "coating", "leaf", "surface"],
    severity: "medium",
    description: "Powdery mildew is a widespread fungal disease characterized by white powdery growth on plant surfaces, affecting a wide range of crops.",
    scientificDescription: "Obligate biotrophic fungi that require living host tissue. Conidia are produced in chains and dispersed by wind. Unlike most fungi, it thrives in dry conditions.",
    causes: ["Moderate temperatures (15-25°C)", "High humidity at night", "Low light conditions", "Dense canopy", "Dry daytime conditions"],
    symptoms: ["White powdery coating on leaves", "Yellowing of affected tissue", "Distorted young leaves", "Premature leaf drop"],
    spread: "Wind-dispersed conidia, very efficient spreader",
    stages: [
      { stage: 1, name: "Initial Colonies", description: "Small white patches on upper leaf surface" },
      { stage: 2, name: "Expansion", description: "Patches merge covering entire leaf" },
      { stage: 3, name: "Sporulation", description: "Heavy white powder production" },
      { stage: 4, name: "Tissue Death", description: "Yellowing and necrosis of covered tissue" }
    ],
    treatments: {
      chemical: ["Sulfur 80% WP @ 3g/L", "Hexaconazole 5% EC @ 2ml/L", "Propiconazole 25% EC @ 1ml/L"],
      organic: ["Potassium bicarbonate spray", "Neem oil (2%) + soap solution", "Milk spray (40% dilution)"],
      fertilizers: ["Reduce nitrogen", "Increase potassium", "Silica supplements"],
      preventive: ["Plant resistant varieties", "Proper spacing", "Avoid overhead watering", "Remove infected parts"],
      treatmentPlan: [
        "Day 1: Apply sulfur-based fungicide",
        "Day 5: Organic neem oil spray",
        "Day 10: Chemical fungicide rotation",
        "Day 15: Preventive spray",
        "Monthly: Maintenance sprays"
      ]
    },
    climate: {
      favorable: ["Temperature 15-25°C", "High night humidity", "Dry days", "Shaded conditions"],
      unfavorable: ["Rain washes spores", "Temperature >35°C", "High air circulation"],
      recovery: ["Improve ventilation", "Morning watering only", "Thin dense canopy"]
    },
    marketplace: [
      { name: "Sulfur Fungicide", platform: "BigHaat", url: "https://www.bighaat.com", price: "₹120-150/kg", type: "pesticide" },
      { name: "Neem Oil Premium", platform: "AgroStar", url: "https://www.agrostar.in", price: "₹180-220/L", type: "organic" },
      { name: "Potassium Silicate", platform: "Krishiseva", url: "https://www.krishiseva.com", price: "₹500-600/kg", type: "fertilizer" }
    ]
  },
  {
    id: "bacterial_leaf_blight",
    name: "Bacterial Leaf Blight",
    scientificName: "Xanthomonas oryzae pv. oryzae",
    type: "bacterial",
    affectedCrops: ["rice"],
    keywords: ["rice", "bacterial", "blight", "yellow", "wilting", "water"],
    severity: "high",
    description: "Bacterial leaf blight is one of the most serious diseases of rice, causing significant yield losses in tropical and subtropical regions.",
    scientificDescription: "The bacterium enters through hydathodes and wounds. It multiplies in the vascular system causing wilting and yellowing.",
    causes: ["High temperature (25-34°C)", "High humidity", "Flooding", "Wounds from insects or storms", "Infected seeds"],
    symptoms: ["Water-soaked lesions on leaf margins", "Yellow to white stripes along leaf edges", "Wilting of seedlings (kresek)", "Milky bacterial ooze"],
    spread: "Water, wind-driven rain, contaminated tools, infected seeds",
    stages: [
      { stage: 1, name: "Water-soaked Lesions", description: "Translucent water-soaked spots on leaf margins" },
      { stage: 2, name: "Yellowing", description: "Lesions turn yellow and expand" },
      { stage: 3, name: "Blight", description: "Entire leaf turns yellow-white" },
      { stage: 4, name: "Kresek", description: "Complete wilting of young plants" }
    ],
    treatments: {
      chemical: ["Copper oxychloride 50% WP @ 3g/L", "Streptomycin sulfate @ 0.5g/L", "Kasugamycin 3% SL @ 2ml/L"],
      organic: ["Copper-based bactericide", "Bacillus subtilis bioagent", "Garlic extract spray"],
      fertilizers: ["Reduce nitrogen", "Apply potassium @ 80 kg/ha", "Zinc sulfate @ 25 kg/ha"],
      preventive: ["Use certified disease-free seeds", "Seed treatment with bactericide", "Avoid flood irrigation", "Remove infected plants"],
      treatmentPlan: [
        "Immediately: Drain flooded fields",
        "Day 1: Apply copper bactericide",
        "Day 3: Remove severely infected plants",
        "Day 7: Second bactericide application",
        "Day 14: Monitor and preventive spray"
      ]
    },
    climate: {
      favorable: ["Temperature 25-34°C", "High humidity >80%", "Flooding conditions", "Strong winds"],
      unfavorable: ["Temperature <20°C", "Dry conditions", "Good drainage"],
      recovery: ["Improve field drainage", "Avoid overhead irrigation", "Reduce plant density"]
    },
    marketplace: [
      { name: "Copper Oxychloride", platform: "BigHaat", url: "https://www.bighaat.com", price: "₹200-250/500g", type: "pesticide" },
      { name: "Streptomycin Bactericide", platform: "AgroStar", url: "https://www.agrostar.in", price: "₹300-400/100g", type: "pesticide" },
      { name: "Zinc Sulfate Fertilizer", platform: "Iffco eBazar", url: "https://www.iffcobazar.in", price: "₹250-300/kg", type: "fertilizer" }
    ]
  },
  {
    id: "nitrogen_deficiency",
    name: "Nitrogen Deficiency",
    scientificName: "Nutrient Deficiency - Macronutrient",
    type: "nutrient_deficiency",
    affectedCrops: ["all crops"],
    keywords: ["yellow", "pale", "light", "green", "stunted", "growth", "deficiency"],
    severity: "medium",
    description: "Nitrogen deficiency is the most common nutrient deficiency in crops, causing yellowing of leaves and stunted growth, significantly reducing yield.",
    scientificDescription: "Nitrogen is essential for chlorophyll synthesis and protein formation. Deficiency causes chlorosis starting from older leaves as nitrogen is mobile in plants.",
    causes: ["Poor soil nitrogen content", "Excessive rainfall leaching", "Sandy soils", "Waterlogged conditions", "Insufficient fertilization"],
    symptoms: ["Yellowing starting from older/lower leaves", "Pale green to yellow color", "Stunted plant growth", "Thin stems", "Early maturity"],
    spread: "Not contagious - environmental/soil condition",
    stages: [
      { stage: 1, name: "Mild Deficiency", description: "Slight yellowing of oldest leaves" },
      { stage: 2, name: "Moderate", description: "Yellowing progresses up the plant" },
      { stage: 3, name: "Severe", description: "Most leaves yellow, growth stunted" },
      { stage: 4, name: "Critical", description: "Plant death if untreated" }
    ],
    treatments: {
      chemical: ["Urea 46% N @ 50 kg/ha", "Ammonium nitrate @ 35 kg/ha", "Calcium ammonium nitrate"],
      organic: ["Compost @ 5 tons/ha", "Farmyard manure @ 10 tons/ha", "Green manure crops"],
      fertilizers: ["Urea top dressing", "DAP (Diammonium phosphate)", "NPK 20:20:0"],
      preventive: ["Soil testing before planting", "Split nitrogen application", "Use slow-release fertilizers", "Maintain soil organic matter"],
      treatmentPlan: [
        "Day 1: Soil test to confirm deficiency",
        "Day 2: Apply urea @ 25 kg/ha as top dressing",
        "Day 7: Foliar spray of 2% urea solution",
        "Day 14: Second soil application",
        "Monthly: Monitor and adjust fertilization"
      ]
    },
    climate: {
      favorable: ["Heavy rainfall causing leaching", "Waterlogged soils", "Cold temperatures reducing uptake"],
      unfavorable: ["Warm temperatures", "Well-drained soils", "Adequate moisture"],
      recovery: ["Improve drainage", "Regular fertilization schedule", "Soil organic matter improvement"]
    },
    marketplace: [
      { name: "Urea Fertilizer 50kg", platform: "Iffco eBazar", url: "https://www.iffcobazar.in", price: "₹266/50kg bag", type: "fertilizer" },
      { name: "DAP Fertilizer", platform: "BigHaat", url: "https://www.bighaat.com", price: "₹1350/50kg bag", type: "fertilizer" },
      { name: "Organic Compost", platform: "AgroStar", url: "https://www.agrostar.in", price: "₹400-500/50kg", type: "organic" }
    ]
  },
  {
    id: "leaf_curl_virus",
    name: "Tomato Leaf Curl Virus",
    scientificName: "Tomato leaf curl New Delhi virus (ToLCNDV)",
    type: "viral",
    affectedCrops: ["tomato", "chili", "cucumber"],
    keywords: ["curl", "curling", "virus", "tomato", "twisted", "mosaic", "yellow"],
    severity: "high",
    description: "Tomato leaf curl virus is a devastating viral disease transmitted by whiteflies, causing severe yield losses in tomato crops across India.",
    scientificDescription: "A begomovirus transmitted by Bemisia tabaci (whitefly) in a persistent manner. The virus replicates in phloem tissue causing characteristic leaf curling.",
    causes: ["Whitefly (Bemisia tabaci) infestation", "High temperature", "Dry conditions favoring whiteflies", "Infected transplants"],
    symptoms: ["Upward or downward leaf curling", "Leaf thickening and brittleness", "Yellowing between veins", "Stunted plant growth", "Reduced fruit set"],
    spread: "Transmitted exclusively by whitefly vectors, not through soil or water",
    stages: [
      { stage: 1, name: "Initial Infection", description: "Mild curling of young leaves" },
      { stage: 2, name: "Systemic Spread", description: "Curling spreads to all new growth" },
      { stage: 3, name: "Severe Symptoms", description: "Severe curling, yellowing, stunting" },
      { stage: 4, name: "Yield Loss", description: "Minimal fruit production" }
    ],
    treatments: {
      chemical: ["Imidacloprid 17.8% SL @ 0.5ml/L (for whitefly)", "Thiamethoxam 25% WG @ 0.3g/L", "Acetamiprid 20% SP @ 0.2g/L"],
      organic: ["Yellow sticky traps", "Neem oil 2% spray", "Reflective mulches"],
      fertilizers: ["Balanced nutrition to boost immunity", "Potassium @ 80 kg/ha", "Micronutrient mix"],
      preventive: ["Use virus-resistant varieties", "Whitefly management", "Remove infected plants immediately", "Avoid planting near infected fields"],
      treatmentPlan: [
        "Immediately: Remove and destroy infected plants",
        "Day 1: Apply insecticide for whitefly control",
        "Day 3: Install yellow sticky traps",
        "Day 7: Repeat insecticide spray",
        "Ongoing: Weekly monitoring for whiteflies"
      ]
    },
    climate: {
      favorable: ["Hot dry weather (30-35°C)", "Low humidity favoring whiteflies", "Drought stress"],
      unfavorable: ["Rainy season reduces whiteflies", "Cool temperatures", "High humidity"],
      recovery: ["Whitefly population control", "Resistant variety replanting", "Crop-free period"]
    },
    marketplace: [
      { name: "Imidacloprid Insecticide", platform: "BigHaat", url: "https://www.bighaat.com", price: "₹350-450/100ml", type: "pesticide" },
      { name: "Yellow Sticky Traps", platform: "AgroStar", url: "https://www.agrostar.in", price: "₹150-200/25 traps", type: "tool" },
      { name: "Neem Oil Concentrate", platform: "Krishiseva", url: "https://www.krishiseva.com", price: "₹200-250/L", type: "organic" }
    ]
  }
];

module.exports = diseaseDatabase;
