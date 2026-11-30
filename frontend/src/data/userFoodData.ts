import { UserFoodProduct, IngredientItem, HealthAlert, ProductAlternative } from '../types';

export const commonFoodAdditivesDict: Record<string, {
  name: string;
  insCode: string;
  category: string;
  purpose: string;
  explanation: string;
  safety: 'safe' | 'moderate' | 'caution';
  healthNotes: string;
}> = {
  'INS 322': {
    name: 'Lecithin (Soy / Sunflower)',
    insCode: 'INS 322',
    category: 'Emulsifier',
    purpose: 'Prevents cocoa butter and water separation',
    explanation: 'A natural fatty substance commonly extracted from soybeans or sunflower seeds. It keeps chocolate, fats, and liquids smoothly blended together without separating.',
    safety: 'safe',
    healthNotes: 'Generally recognized as safe (GRAS). Essential source of choline. Persons with severe soy allergies should verify source.'
  },
  'INS 500(ii)': {
    name: 'Sodium Hydrogen Carbonate (Baking Soda)',
    insCode: 'INS 500(ii)',
    category: 'Leavening Agent',
    purpose: 'Makes dough rise and adds airy texture',
    explanation: 'Standard household baking soda. It releases harmless carbon dioxide bubbles when heated, giving biscuits and cakes their light, crunchy texture.',
    safety: 'safe',
    healthNotes: 'Safe for general consumption; contributes slightly to overall sodium intake.'
  },
  'INS 503(ii)': {
    name: 'Ammonium Bicarbonate',
    insCode: 'INS 503(ii)',
    category: 'Raising Agent',
    purpose: 'Produces extra crispiness in dry biscuits',
    explanation: 'A traditional baker raising salt used for thin cookies and crackers. It completely evaporates during baking, leaving no chemical trace in the finished biscuit.',
    safety: 'safe',
    healthNotes: 'Completely dissipates in the oven heat; safe for consumer intake.'
  },
  'INS 621': {
    name: 'Monosodium Glutamate (MSG)',
    insCode: 'INS 621',
    category: 'Flavor Enhancer',
    purpose: 'Enhances savory and umami taste',
    explanation: 'The sodium salt of glutamic acid, an amino acid naturally present in tomatoes and aged cheese. It activates savory receptors on the tongue, making broth and spice seasonings taste richer.',
    safety: 'moderate',
    healthNotes: 'Safe according to WHO and FSSAI. Sensitive individuals may experience mild temporary symptoms; high consumption adds to dietary sodium.'
  },
  'INS 627': {
    name: 'Disodium Guanylate',
    insCode: 'INS 627',
    category: 'Flavor Enhancer',
    purpose: 'Boosts umami synergy with MSG',
    explanation: 'A nucleotide seasoning that works synergistically with MSG so food manufacturers can use less total salt while retaining intense savory taste.',
    safety: 'moderate',
    healthNotes: 'Metabolizes into uric acid; individuals with gout or hyperuricemia should consume in moderation.'
  },
  'INS 631': {
    name: 'Disodium Inosinate',
    insCode: 'INS 631',
    category: 'Flavor Enhancer',
    purpose: 'Umami flavor amplifier',
    explanation: 'Works together with Disodium Guanylate and glutamates to heighten broth and seasoning flavors.',
    safety: 'moderate',
    healthNotes: 'Often derived from tapioca or fermented starch, though occasionally from fish or meat byproducts.'
  },
  'INS 330': {
    name: 'Citric Acid',
    insCode: 'INS 330',
    category: 'Acidity Regulator & Antioxidant',
    purpose: 'Provides tart, sour flavor and prevents oxidation',
    explanation: 'The same natural acid found in lemons, limes, and oranges. Added to packaged foods and beverages to balance sweetness and preserve freshness.',
    safety: 'safe',
    healthNotes: 'Completely natural and safe for human metabolism.'
  },
  'INS 150d': {
    name: 'Caramel Color IV (Sulfite Ammonia Caramel)',
    insCode: 'INS 150d',
    category: 'Food Coloring',
    purpose: 'Imparts rich brown/dark amber hue',
    explanation: 'Manufactured by heating food-grade carbohydrates in the presence of sulfites and ammonium compounds to create consistent dark brown coloration for colas, seasonings, and baked goods.',
    safety: 'caution',
    healthNotes: 'Acceptable in regulated limits, but contains trace byproduct 4-MEI. High consumption is discouraged by nutritionists.'
  },
  'INS 102': {
    name: 'Tartrazine (FD&C Yellow No. 5)',
    insCode: 'INS 102',
    category: 'Synthetic Colorant',
    purpose: 'Imparts bright lemon yellow hue',
    explanation: 'A synthetic coal-tar derived food dye widely used in powdered drinks, instant snacks, and yellow candies.',
    safety: 'caution',
    healthNotes: 'Can trigger mild allergic reactions or hyperactivity in sensitive children. Many clean-label brands now replace it with natural Turmeric (Curcumin).'
  },
  'Palm Oil': {
    name: 'Refined Palm Oil',
    insCode: 'FAT-PALM',
    category: 'Fats & Oils',
    purpose: 'Low-cost frying medium & shelf-life stabilizer',
    explanation: 'A tropical vegetable oil with very high stability against rancidity, making it universally popular for commercial chips, biscuits, and instant noodles.',
    safety: 'caution',
    healthNotes: 'Contains roughly 50% saturated fatty acids (palmitic acid). Regular high consumption raises LDL (bad) cholesterol and cardiovascular risk.'
  },
  'Maltodextrin': {
    name: 'Maltodextrin',
    insCode: 'CARB-MALTO',
    category: 'Carbohydrate Bulking Agent',
    purpose: 'Improves mouthfeel and disperses spice powder',
    explanation: 'A refined starch hydrolysate that dissolves quickly in water. It is almost tasteless and acts as a carrier powder for seasonings.',
    safety: 'moderate',
    healthNotes: 'Has an extremely high Glycemic Index (GI 85-105), higher than table sugar! Can cause sharp blood glucose spikes in diabetic individuals.'
  },
  'Invert Sugar Syrup': {
    name: 'Invert Sugar / Liquid Glucose',
    insCode: 'SWEET-INVERT',
    category: 'Sweetener & Humectant',
    purpose: 'Retains moisture and prevents crystallization',
    explanation: 'A blend of glucose and fructose produced by splitting sucrose. It retains moisture so packaged biscuits and cakes stay soft and chewable.',
    safety: 'moderate',
    healthNotes: 'Rapidly absorbed simple sugars that contribute to daily added sugar intake without dietary fiber.'
  }
};

export const sampleUserProducts: UserFoodProduct[] = [
  {
    id: 'DEMO-PROD-01',
    name: 'FreshBite Choco Delight Biscuits',
    brand: 'FreshBite Foods Pvt. Ltd.',
    category: 'Packaged Biscuits & Bakery',
    claimedNetWeight: '120 g',
    imageUrl: '', // Will use default SVG or uploaded image
    vegClassification: 'veg',
    nutrition: {
      servingSize: '30 g (approx. 3 biscuits)',
      calories: 144,
      totalFat: 6.2,
      saturatedFat: 3.4,
      transFat: 0.05,
      carbohydrates: 20.8,
      totalSugar: 11.2,
      addedSugar: 9.8,
      protein: 1.8,
      sodium: 118,
      fiber: 0.7
    },
    ingredients: [
      {
        name: 'Refined Wheat Flour (Maida)',
        category: 'Base Cereal',
        purpose: 'Primary structural matrix',
        plainExplanation: 'Milled wheat flour stripped of natural bran and wheat germ fiber.',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: false }
      },
      {
        name: 'Sugar',
        category: 'Sweetener',
        purpose: 'Provides sweetness and crunchiness',
        plainExplanation: 'Refined sucrose crystals providing rapid energy.',
        safetyRating: 'moderate',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Refined Palm Oil',
        insCode: 'FAT-PALM',
        category: 'Shortening Fat',
        purpose: 'Texture crispiness and mouthfeel',
        plainExplanation: 'Plant-derived cooking fat high in saturated fatty acids.',
        safetyRating: 'caution',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Cocoa Solids (4.5%)',
        category: 'Flavor',
        purpose: 'Rich chocolate flavor and color',
        plainExplanation: 'Pure non-fat solids extracted from processed cacao beans.',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Invert Sugar Syrup',
        insCode: 'SWEET-INVERT',
        category: 'Liquid Sweetener',
        purpose: 'Maintains freshness and moisture balance',
        plainExplanation: 'Liquid glucose-fructose syrup preventing the biscuit from drying out.',
        safetyRating: 'moderate',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Lecithin (Soy)',
        insCode: 'INS 322',
        category: 'Emulsifier',
        purpose: 'Blends cocoa fats and flour evenly',
        plainExplanation: 'Natural phospholipid derived from soybeans keeping fats uniform.',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Sodium Hydrogen Carbonate',
        insCode: 'INS 500(ii)',
        category: 'Raising Agent',
        purpose: 'Aerates dough for crisp bite',
        plainExplanation: 'Everyday baking soda releasing micro air pockets.',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Ammonium Bicarbonate',
        insCode: 'INS 503(ii)',
        category: 'Baking Salt',
        purpose: 'Ensures crisp, snap texture',
        plainExplanation: 'Volatile leavening salt that leaves no residue after baking.',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      }
    ],
    healthAlerts: [
      {
        id: 'HA-SUGAR-01',
        nutrient: 'Added Sugar',
        level: 'HIGH',
        value: '37.3g / 100g',
        threshold: '> 10g / 100g',
        alertType: 'danger',
        message: 'High Added Sugar Alert: 37% of this product is sugar!',
        healthImpact: 'Consuming 1 serving uses nearly 40% of the recommended daily maximum sugar intake (25g). Frequent consumption increases insulin resistance, metabolic risk, and dental cavities.'
      },
      {
        id: 'HA-SATFAT-01',
        nutrient: 'Saturated Fat',
        level: 'HIGH',
        value: '11.3g / 100g',
        threshold: '> 5g / 100g',
        alertType: 'warning',
        message: 'Elevated Saturated Fats from Palm Oil',
        healthImpact: 'High in palmitic saturated fatty acids. Saturated fats over 10% of total daily calories can elevate LDL bad cholesterol.'
      }
    ],
    dietaryFlags: {
      'vegetarian': true,
      'vegan': false, // Processed on lines handling milk solids; trace dairy
      'gluten-free': false, // Wheat flour
      'dairy-free': false,
      'nut-free': true,
      'low-sugar': false, // Very high sugar
      'low-sodium': true,
      'halal': true,
      'keto': false
    },
    alternatives: [
      {
        id: 'ALT-01',
        name: 'NutriChoice Whole Wheat & Oats Cookies',
        brand: 'Britannia Health Care',
        category: 'Health Biscuits',
        calories: 112,
        sugar: 3.2,
        sodium: 85,
        protein: 3.4,
        healthyHighlight: '70% less sugar, whole grain oats, and 3x more dietary fiber.',
        dietaryBadges: ['High Fiber', 'Whole Grain', 'Low Sugar']
      },
      {
        id: 'ALT-02',
        name: 'YogaBar 100% Multigrain Energy Bar',
        brand: 'YogaBar',
        category: 'Clean Nutrition Bar',
        calories: 155,
        sugar: 4.8,
        sodium: 40,
        protein: 5.5,
        healthyHighlight: 'Sweetened with dates and honey; zero palm oil or refined maida.',
        dietaryBadges: ['Clean Label', 'No Palm Oil', 'Natural Seeds']
      }
    ],
    complianceSummary: {
      score: 98,
      status: 'COMPLIANT',
      mrp: '₹35.00 (Incl. of all taxes)',
      batchNo: 'FB-2026-CH889',
      expiryDate: 'Best Before 6 Months from Mfg',
      manufacturer: 'FreshBite Foods Pvt. Ltd., Bhopal, M.P.',
      grievanceContact: 'care@freshbitefoods.com • 1800-200-8899'
    }
  },
  {
    id: 'DEMO-PROD-02',
    name: 'QuickBite Instant Masala Noodles',
    brand: 'QuickBite Foods India',
    category: 'Instant Noodles & Snacks',
    claimedNetWeight: '70 g',
    imageUrl: '',
    vegClassification: 'veg',
    nutrition: {
      servingSize: '70 g (1 prepared pack)',
      calories: 312,
      totalFat: 13.8,
      saturatedFat: 6.4,
      transFat: 0.08,
      carbohydrates: 42.5,
      totalSugar: 2.1,
      addedSugar: 0.8,
      protein: 6.8,
      sodium: 895, // Extremely high!
      fiber: 2.2
    },
    ingredients: [
      {
        name: 'Refined Wheat Flour',
        category: 'Base Starch',
        purpose: 'Noodle strands',
        plainExplanation: 'Refined maida flour molded into dried noodle cakes.',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: false }
      },
      {
        name: 'Refined Palm Oil',
        insCode: 'FAT-PALM',
        category: 'Frying Medium',
        purpose: 'Deep fries the noodle cake for 2-minute cooking',
        plainExplanation: 'Noodle cakes are flash-fried in hot palm oil at the factory so they reconstitute in boiling water.',
        safetyRating: 'caution',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Iodized Salt',
        category: 'Mineral',
        purpose: 'Taste & preservation',
        plainExplanation: 'Table salt.',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Monosodium Glutamate',
        insCode: 'INS 621',
        category: 'Flavor Enhancer',
        purpose: 'Produces punchy savory umami masala taste',
        plainExplanation: 'Purified glutamate salt giving intense savory depth to the tastemaker broth.',
        safetyRating: 'moderate',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Disodium 5-Guanylate & Inosinate',
        insCode: 'INS 627 / 631',
        category: 'Umami Boosters',
        purpose: 'Multiplies savory tongue reception',
        plainExplanation: 'Nucleotide enhancers that double the impact of seasoning spices.',
        safetyRating: 'moderate',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Caramel IV',
        insCode: 'INS 150d',
        category: 'Colorant',
        purpose: 'Rich toasted brown broth color',
        plainExplanation: 'Ammonia-sulfite processed caramel coloring.',
        safetyRating: 'caution',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      }
    ],
    healthAlerts: [
      {
        id: 'HA-SODIUM-02',
        nutrient: 'Sodium (Salt)',
        level: 'HIGH',
        value: '895 mg / serving (1278 mg / 100g)',
        threshold: '> 400 mg / 100g',
        alertType: 'danger',
        message: 'Critical High Sodium Alert: 45% of WHO Daily Salt Limit in 1 Bowl!',
        healthImpact: 'A single 70g pack delivers almost half of the maximum daily sodium allowance (2000mg). High sodium triggers immediate arterial fluid retention and elevated blood pressure.'
      },
      {
        id: 'HA-SATFAT-02',
        nutrient: 'Saturated Fat',
        level: 'HIGH',
        value: '6.4 g / pack',
        threshold: '> 5g / 100g',
        alertType: 'danger',
        message: 'Deep-Fried in Palm Oil (High Saturated Fat)',
        healthImpact: 'Flash-fried in commercial palm fat. Delivers nearly one-third of daily saturated fat limit.'
      }
    ],
    dietaryFlags: {
      'vegetarian': true,
      'vegan': true,
      'gluten-free': false,
      'dairy-free': true,
      'nut-free': true,
      'low-sugar': true,
      'low-sodium': false, // High sodium
      'halal': true,
      'keto': false
    },
    alternatives: [
      {
        id: 'ALT-11',
        name: 'WickedGud 100% Millet Hakka Noodles',
        brand: 'WickedGud',
        category: 'Air-Dried Millet Noodles',
        calories: 220,
        sugar: 1.2,
        sodium: 240,
        protein: 9.8,
        healthyHighlight: 'Steamed & air-dried (0% palm oil), made from Foxtail & Ragi millets with 70% lower sodium.',
        dietaryBadges: ['Zero Palm Oil', 'Air Dried', 'Rich in Millet Protein']
      },
      {
        id: 'ALT-12',
        name: 'Slurrp Farm Foxtail Millet Noodles',
        brand: 'Slurrp Farm',
        category: 'Wholesome Noodles',
        calories: 235,
        sugar: 1.5,
        sodium: 310,
        protein: 8.5,
        healthyHighlight: 'No MSG or chemical flavor enhancers, gentle natural cold-ground spices.',
        dietaryBadges: ['No Added MSG', 'Kids Safe', 'Millet Rich']
      }
    ],
    complianceSummary: {
      score: 74,
      status: 'POTENTIAL_VIOLATIONS',
      mrp: '₹14.00 (Incl. of all taxes)',
      batchNo: 'QB-NOODLE-441',
      expiryDate: '09/2026',
      manufacturer: 'QuickBite Foods Pvt. Ltd., Pune',
      grievanceContact: 'help@quickbite.in • 020-41009988'
    }
  },
  {
    id: 'DEMO-PROD-03',
    name: 'PureTropics Mango Nectar Drink',
    brand: 'PureTropics Beverages Ltd.',
    category: 'Fruit Drinks & Juices',
    claimedNetWeight: '200 ml',
    imageUrl: '',
    vegClassification: 'veg',
    nutrition: {
      servingSize: '200 ml (1 tetra pack)',
      calories: 122,
      totalFat: 0.1,
      saturatedFat: 0.0,
      transFat: 0.0,
      carbohydrates: 30.2,
      totalSugar: 28.4,
      addedSugar: 22.5, // Extreme!
      protein: 0.4,
      sodium: 32,
      fiber: 0.5
    },
    ingredients: [
      {
        name: 'Water',
        category: 'Base Liquid',
        purpose: 'Beverage carrier',
        plainExplanation: 'Purified water.',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Mango Pulp (22%)',
        category: 'Fruit Component',
        purpose: 'Natural fruit base',
        plainExplanation: 'Concentrated Alphonso mango puree.',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Sugar (Sucrose)',
        category: 'Added Sweetener',
        purpose: 'High sweetness',
        plainExplanation: 'Added cane sugar syrup.',
        safetyRating: 'caution',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Acidity Regulator (INS 330)',
        insCode: 'INS 330',
        category: 'Acidity Regulator',
        purpose: 'Tartness balance',
        plainExplanation: 'Citric acid.',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      },
      {
        name: 'Antioxidant (INS 300)',
        insCode: 'INS 300',
        category: 'Antioxidant',
        purpose: 'Preserves fruit color and freshness',
        plainExplanation: 'Vitamin C (Ascorbic Acid).',
        safetyRating: 'safe',
        dietarySuitability: { vegetarian: true, vegan: true, glutenFree: true }
      }
    ],
    healthAlerts: [
      {
        id: 'HA-SUGAR-03',
        nutrient: 'Added Sugar',
        level: 'HIGH',
        value: '22.5 g / pack (approx. 5.5 teaspoons!)',
        threshold: '> 10g / 100ml',
        alertType: 'danger',
        message: 'Excessive Added Sugar: 5.5 Teaspoons of Sugar in One Pack!',
        healthImpact: 'Consuming this single drink exceeds 90% of the entire daily sugar recommendation for adults (25g). Rapid liquid sugar spikes blood sugar within 15 minutes.'
      }
    ],
    dietaryFlags: {
      'vegetarian': true,
      'vegan': true,
      'gluten-free': true,
      'dairy-free': true,
      'nut-free': true,
      'low-sugar': false, // High sugar
      'low-sodium': true,
      'halal': true,
      'keto': false
    },
    alternatives: [
      {
        id: 'ALT-21',
        name: 'Raw Pressery 100% Tender Coconut Water',
        brand: 'Raw Pressery',
        category: 'Cold-Pressed Natural Drink',
        calories: 38,
        sugar: 7.2,
        sodium: 48,
        protein: 0.8,
        healthyHighlight: 'Zero added sugar, zero chemical preservatives, naturally packed with potassium and electrolytes.',
        dietaryBadges: ['Zero Added Sugar', '100% Natural', 'Electrolyte Rich']
      },
      {
        id: 'ALT-22',
        name: 'Real Activ 100% Orange & Apple Juice',
        brand: 'Dabur Real Activ',
        category: 'Unsweetened Juice',
        calories: 78,
        sugar: 15.0,
        sodium: 25,
        protein: 1.1,
        healthyHighlight: '100% juice blend with absolutely no added sucrose or artificial sweeteners.',
        dietaryBadges: ['No Added Sugar', 'Rich in Vitamin C']
      }
    ],
    complianceSummary: {
      score: 95,
      status: 'COMPLIANT',
      mrp: '₹20.00 (Incl. of all taxes)',
      batchNo: 'PT-MANGO-881',
      expiryDate: '12/2026',
      manufacturer: 'PureTropics Beverages, Bengaluru',
      grievanceContact: 'feedback@puretropics.com • 1800-419-7700'
    }
  }
];

export const sampleFoodKnowledgeBase = [
  {
    topic: 'INS 322 (Soy Lecithin)',
    category: 'Additives',
    answer: 'INS 322 is Lecithin, typically extracted from soybean or sunflower seeds. It is an emulsifier that helps oil and water mix. It is completely safe and vegetarian (unless specifically noted as animal origin, which is extremely rare in commercial foods).'
  },
  {
    topic: 'Net Quantity "When Packed"',
    category: 'Legal Metrology Rules',
    answer: 'Under the Legal Metrology (Packaged Commodities) Rules, 2011, commodities that lose moisture naturally (like soaps or dry fruits) must state "When Packed" alongside the net weight. If a standard product without statutory moisture exemption states this to hide weight loss, it violates Rule 6(1)(c).'
  },
  {
    topic: 'How to detect hidden added sugars',
    category: 'Nutrition',
    answer: 'Look at the ingredients list for words ending in "-ose" (fructose, glucose, dextrose, maltose) or words like Invert Sugar, High Fructose Corn Syrup (HFCS), Malt Extract, Agave Nectar, and Cane Juice Crystals. Ingredients are listed in order of descending weight!'
  },
  {
    topic: 'Green Veg Emblem vs Brown Dot',
    category: 'Dietary',
    answer: 'Under FSSAI regulations, a green square with a green filled circle indicates 100% vegetarian food ingredients. A brown square with a brown filled circle (or triangle in newer regulations) designates non-vegetarian contents (meat, poultry, egg, or fish derivatives).'
  },
  {
    topic: 'Recommended Daily Intake Limits (ICMR / WHO)',
    category: 'Health Guidelines',
    answer: 'For an average adult: Calories ~2000 kcal/day; Added Sugars maximum 25g/day (approx 6 teaspoons); Sodium maximum 2000mg/day (approx 5g table salt); Saturated Fat maximum 20g/day.'
  }
];
