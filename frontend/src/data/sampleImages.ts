// High-fidelity SVG label mockups for offline, reliable SIH presentations

export const sampleProducts = {
  compliantBiscuit: {
    id: 'DEMO-PROD-01',
    name: 'FreshBite Choco Delight Biscuits (120g)',
    brand: 'FreshBite Foods Pvt. Ltd.',
    category: 'Packaged Food & Confectionery',
    claimedNetWeight: '120 g',
    sampleLocation: 'Reliance Smart Superstore, Arera Colony, Bhopal, MP',
    scenarioType: 'compliant' as const,
    description: 'Compliant packaged biscuits with all 9 statutory declarations clearly legible.',
    imageSvg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="%23fdfaf6"/>
          <stop offset="100%" stop-color="%23f1ebe1"/>
        </linearGradient>
        <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="2" dy="4" stdDeviation="6" flood-opacity="0.15"/>
        </filter>
      </defs>
      
      <!-- Package Body -->
      <rect x="50" y="30" width="700" height="540" rx="16" fill="url(%23bg)" stroke="%23d4a373" stroke-width="2" filter="url(%23shadow)"/>
      
      <!-- Decorative Brand Header Strip -->
      <path d="M 50 46 Q 400 30 750 46 L 750 110 L 50 110 Z" fill="%2378350f"/>
      <text x="400" y="82" fill="%23fef3c7" font-family="Arial, sans-serif" font-size="28" font-weight="900" text-anchor="middle" letter-spacing="2">FRESHBITE CHOCO DELIGHT</text>
      <text x="400" y="102" fill="%23fde68a" font-family="Arial, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">ENROBED CHOCOLATE BISCUITS • 100% VEGETARIAN</text>
      
      <!-- Veg Emblem -->
      <rect x="75" y="125" width="26" height="26" fill="none" stroke="%2316a34a" stroke-width="2"/>
      <circle cx="88" cy="138" r="7" fill="%2316a34a"/>
      <text x="110" y="142" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="%23166534">100% VEG</text>

      <!-- Panel 1: Statutory Declarations (Legal Metrology Rules 2011) -->
      <rect x="75" y="165" width="380" height="385" rx="8" fill="white" stroke="%23cbd5e1" stroke-width="1.5"/>
      <text x="90" y="190" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="%231e293b">STATUTORY DECLARATIONS (PACKAGED COMMODITIES RULES, 2011)</text>
      <line x1="90" y1="198" x2="435" y2="198" stroke="%23e2e8f0" stroke-width="1.5"/>

      <!-- Generic Name -->
      <text x="90" y="220" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">GENERIC NAME:</text>
      <text x="185" y="220" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="%230f172a">CHOCOLATE ENROBED BISCUITS</text>

      <!-- Net Quantity (Rule 6(1)(c) & Rule 7) -->
      <text x="90" y="250" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">NET QUANTITY:</text>
      <text x="185" y="252" font-family="Arial, sans-serif" font-size="16" font-weight="900" fill="%230f172a">120 g</text>
      <text x="235" y="250" font-family="Arial, sans-serif" font-size="10" fill="%2364748b">(When Packed)</text>

      <!-- Unit Sale Price (USP) -->
      <text x="90" y="280" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">UNIT SALE PRICE:</text>
      <text x="210" y="280" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="%230f172a">₹ 0.33 / g</text>

      <!-- MRP (Rule 6(1)(e)) -->
      <text x="90" y="312" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">MAX. RETAIL PRICE (MRP):</text>
      <text x="250" y="315" font-family="Arial, sans-serif" font-size="18" font-weight="900" fill="%23b91c1c">₹ 40.00</text>
      <text x="90" y="330" font-family="Arial, sans-serif" font-size="10" fill="%2364748b">(Inclusive of all taxes)</text>

      <!-- Dates -->
      <text x="90" y="360" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">MFD. DATE:</text>
      <text x="165" y="360" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="%230f172a">08 / 2026</text>

      <text x="260" y="360" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">BEST BEFORE:</text>
      <text x="350" y="360" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="%230f172a">6 MONTHS</text>
      <text x="90" y="375" font-family="Arial, sans-serif" font-size="10" fill="%2364748b">Batch No: FB-2026-CH889</text>

      <!-- Manufacturer (Rule 6(1)(a)) -->
      <text x="90" y="405" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">MANUFACTURED &amp; PACKED BY:</text>
      <text x="90" y="425" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%231e293b">FreshBite Foods Private Limited</text>
      <text x="90" y="440" font-family="Arial, sans-serif" font-size="10" fill="%23475569">Plot No. 14, Phase-II, Mandideep Industrial Area,</text>
      <text x="90" y="454" font-family="Arial, sans-serif" font-size="10" fill="%23475569">District Raisen, Bhopal Region, Madhya Pradesh - 462046</text>

      <!-- Country of Origin -->
      <text x="90" y="480" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">COUNTRY OF ORIGIN:</text>
      <text x="225" y="480" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="%230f172a">INDIA</text>

      <!-- Consumer Care (Rule 6(1)(h)) -->
      <rect x="85" y="495" width="360" height="45" rx="4" fill="%23f8fafc" stroke="%23e2e8f0"/>
      <text x="95" y="512" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="%230369a1">CONSUMER CARE EXECUTIVE / FEEDBACK:</text>
      <text x="95" y="527" font-family="Arial, sans-serif" font-size="9.5" fill="%23334155">Toll Free: 1800-233-4567 | Email: care@freshbitefoods.in</text>

      <!-- Right Column: Nutritional & Barcode Panel -->
      <rect x="475" y="165" width="250" height="385" rx="8" fill="white" stroke="%23cbd5e1" stroke-width="1.5"/>
      <text x="490" y="190" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="%231e293b">NUTRITIONAL INFORMATION</text>
      <text x="490" y="205" font-family="Arial, sans-serif" font-size="10" fill="%2364748b">Approx. values per 100g product:</text>
      <line x1="490" y1="212" x2="710" y2="212" stroke="%23e2e8f0"/>
      <text x="490" y="230" font-family="Arial, sans-serif" font-size="10" fill="%23334155">Energy: 482 kcal</text>
      <text x="490" y="248" font-family="Arial, sans-serif" font-size="10" fill="%23334155">Carbohydrates: 68.4 g (Sugar: 28.5 g)</text>
      <text x="490" y="266" font-family="Arial, sans-serif" font-size="10" fill="%23334155">Protein: 6.2 g</text>
      <text x="490" y="284" font-family="Arial, sans-serif" font-size="10" fill="%23334155">Total Fat: 20.8 g (Trans Fat: 0 g)</text>
      
      <!-- FSSAI License -->
      <rect x="490" y="315" width="220" height="40" rx="4" fill="%23f8fafc" stroke="%23cbd5e1"/>
      <text x="500" y="332" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="%231e293b">fssai Lic No: 10018026000412</text>
      <text x="500" y="347" font-family="Arial, sans-serif" font-size="9" fill="%2364748b">Food Safety &amp; Standards Authority of India</text>

      <!-- Barcode -->
      <g transform="translate(500, 390)">
        <rect x="0" y="0" width="200" height="85" fill="%23ffffff"/>
        <!-- Barcode lines -->
        <rect x="10" y="10" width="3" height="50" fill="%23000"/>
        <rect x="16" y="10" width="1" height="50" fill="%23000"/>
        <rect x="20" y="10" width="4" height="50" fill="%23000"/>
        <rect x="28" y="10" width="2" height="50" fill="%23000"/>
        <rect x="34" y="10" width="5" height="50" fill="%23000"/>
        <rect x="43" y="10" width="2" height="50" fill="%23000"/>
        <rect x="48" y="10" width="3" height="50" fill="%23000"/>
        <rect x="56" y="10" width="4" height="50" fill="%23000"/>
        <rect x="64" y="10" width="1" height="50" fill="%23000"/>
        <rect x="70" y="10" width="4" height="50" fill="%23000"/>
        <rect x="78" y="10" width="2" height="50" fill="%23000"/>
        <rect x="85" y="10" width="3" height="50" fill="%23000"/>
        <rect x="94" y="10" width="5" height="50" fill="%23000"/>
        <rect x="104" y="10" width="2" height="50" fill="%23000"/>
        <rect x="110" y="10" width="3" height="50" fill="%23000"/>
        <rect x="118" y="10" width="1" height="50" fill="%23000"/>
        <rect x="124" y="10" width="4" height="50" fill="%23000"/>
        <rect x="133" y="10" width="2" height="50" fill="%23000"/>
        <rect x="140" y="10" width="3" height="50" fill="%23000"/>
        <rect x="150" y="10" width="4" height="50" fill="%23000"/>
        <rect x="160" y="10" width="2" height="50" fill="%23000"/>
        <rect x="170" y="10" width="3" height="50" fill="%23000"/>
        <text x="100" y="74" font-family="Courier, monospace" font-size="12" font-weight="bold" text-anchor="middle">8 901234 567890</text>
      </g>
      <text x="490" y="515" font-family="Arial, sans-serif" font-size="9" fill="%2394a3b8">Dispose Responsibly | Keep City Clean</text>
    </svg>`
  },

  defectiveSnacks: {
    id: 'DEMO-PROD-02',
    name: 'SpiceTreat Crispy Aloo Bhujia (200g)',
    brand: 'SpiceTreat Snacks LLP',
    category: 'Packaged Snacks / Namkeen',
    claimedNetWeight: '200 g',
    sampleLocation: 'Gupta Kirana Store, New Market, Bhopal, MP',
    scenarioType: 'violations' as const,
    description: 'Non-compliant snack pouch with missing consumer care, improper date code, and undersized font height.',
    imageSvg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
      <defs>
        <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="%23fff1f2"/>
          <stop offset="100%" stop-color="%23fed7aa"/>
        </linearGradient>
      </defs>
      
      <!-- Package Body -->
      <rect x="60" y="30" width="680" height="540" rx="14" fill="url(%23bg2)" stroke="%23e11d48" stroke-width="2"/>
      
      <!-- Brand Header -->
      <rect x="60" y="30" width="680" height="85" fill="%23991b1b"/>
      <text x="400" y="75" fill="%23fef08a" font-family="Arial, sans-serif" font-size="32" font-weight="900" text-anchor="middle">SPICETREAT ALOO BHUJIA</text>
      <text x="400" y="100" fill="%23fecdd3" font-family="Arial, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">CRUNCHY &amp; SPICY POTATO EXTRUDED SNACK</text>
      
      <!-- Left Panel: Label with Deficiencies -->
      <rect x="85" y="140" width="370" height="410" rx="6" fill="white" stroke="%23e2e8f0" stroke-width="1.5"/>
      
      <text x="100" y="170" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">COMMODITY:</text>
      <text x="180" y="170" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="%231e293b">ALOO BHUJIA NAMKEEN</text>

      <!-- VIOLATION 1: Sub-statutory font size for Net Quantity (Rule 7 requires min 4.0mm numeral height for >100g to 500g) -->
      <text x="100" y="210" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">Net Wt:</text>
      <!-- Tiny font height rendered deliberately small -->
      <text x="160" y="210" font-family="Arial, sans-serif" font-size="8" fill="%23334155">200g (Approx)</text>

      <!-- MRP Declaration with missing taxes clarification -->
      <text x="100" y="250" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">MRP :</text>
      <text x="145" y="252" font-family="Arial, sans-serif" font-size="16" font-weight="900" fill="%230f172a">Rs 55/-</text>
      <!-- Proviso (USP) missing! -->

      <!-- VIOLATION 2: Ambiguous truncated date code (Violates Rule 6(1)(d)) -->
      <text x="100" y="295" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">MFD :</text>
      <text x="145" y="295" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23b91c1c">26 B-04</text>
      <text x="100" y="315" font-family="Arial, sans-serif" font-size="9" fill="%23dc2626">*Ambiguous: Month and full 4-digit/2-digit year omitted</text>

      <!-- Manufacturer details -->
      <text x="100" y="355" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23475569">Mfd By:</text>
      <text x="100" y="375" font-family="Arial, sans-serif" font-size="11" fill="%231e293b">SpiceTreat Snacks LLP</text>
      <text x="100" y="392" font-family="Arial, sans-serif" font-size="10" fill="%23475569">Sector C, Govindpura Industrial Area, Bhopal, MP</text>

      <!-- VIOLATION 3: Consumer Care Notice COMPLETELY MISSING -->
      <rect x="95" y="425" width="350" height="90" rx="4" fill="%23fef2f2" stroke="%23fca5a5" stroke-dasharray="4"/>
      <text x="110" y="450" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23991b1b">[MISSING MANDATORY FIELD]</text>
      <text x="110" y="470" font-family="Arial, sans-serif" font-size="10" fill="%23b91c1c">Consumer Care Details (Rule 6(1)(h)) NOT FOUND</text>
      <text x="110" y="490" font-family="Arial, sans-serif" font-size="9" fill="%237f1d1d">No email, telephone number, or postal address of officer provided.</text>

      <!-- Right Panel: Ingredients & Illustration -->
      <rect x="475" y="140" width="245" height="410" rx="6" fill="white" stroke="%23e2e8f0" stroke-width="1.5"/>
      <text x="490" y="170" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%231e293b">INGREDIENTS:</text>
      <text x="490" y="190" font-family="Arial, sans-serif" font-size="9.5" fill="%23475569">Potato Flakes (45%), Edible Vegetable</text>
      <text x="490" y="205" font-family="Arial, sans-serif" font-size="9.5" fill="%23475569">Oil (Palmolein), Gram Flour (Besan),</text>
      <text x="490" y="220" font-family="Arial, sans-serif" font-size="9.5" fill="%23475569">Iodised Salt, Chilli Powder, Spices.</text>

      <g transform="translate(500, 260)">
        <circle cx="90" cy="80" r="60" fill="%23fed7aa" opacity="0.6"/>
        <text x="90" y="85" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="%23c2410c" text-anchor="middle">SNACK POUCH LABEL</text>
      </g>
      <text x="490" y="440" font-family="Arial, sans-serif" font-size="9" fill="%2394a3b8">Lot: SP-26</text>
    </svg>`
  },

  shampooReview: {
    id: 'DEMO-PROD-03',
    name: 'NatureGlow Ayurvedic Herbal Shampoo (180ml)',
    brand: 'NatureNest Consumer Products Ltd.',
    category: 'Personal Care & Cosmetics',
    claimedNetWeight: '180 ml',
    sampleLocation: 'HealthPlus Pharmacy, MP Nagar, Bhopal, MP',
    scenarioType: 'review' as const,
    description: 'Cosmetic bottle with cylindrical curvature causing optical glare and partial label occlusion.',
    imageSvg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
      <defs>
        <linearGradient id="bottle" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="%23064e3b"/>
          <stop offset="35%" stop-color="%23047857"/>
          <stop offset="50%" stop-color="%2334d399"/>
          <stop offset="70%" stop-color="%23059669"/>
          <stop offset="100%" stop-color="%23022c22"/>
        </linearGradient>
        <linearGradient id="glare" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="%23ffffff" stop-opacity="0"/>
          <stop offset="50%" stop-color="%23ffffff" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="%23ffffff" stop-opacity="0"/>
        </linearGradient>
      </defs>
      
      <rect width="800" height="600" fill="%23f8fafc"/>
      
      <!-- Cylindrical Bottle Silhouette -->
      <rect x="230" y="40" width="340" height="520" rx="30" fill="url(%23bottle)"/>
      <!-- Bottle neck and cap -->
      <rect x="340" y="15" width="120" height="35" rx="6" fill="%2310b981" stroke="%23065f46" stroke-width="2"/>
      
      <!-- Curved Label Surface -->
      <rect x="260" y="90" width="280" height="430" rx="12" fill="%23ffffff" opacity="0.95"/>

      <!-- Optical Glare across text (simulating real mobile camera curvature reflection) -->
      <rect x="330" y="90" width="80" height="430" fill="url(%23glare)"/>

      <text x="400" y="130" font-family="Arial, sans-serif" font-size="18" font-weight="900" fill="%23065f46" text-anchor="middle">NATUREGLOW</text>
      <text x="400" y="150" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="%23047857" text-anchor="middle">AYURVEDIC INTENSE SHINE SHAMPOO</text>
      
      <!-- Net Content -->
      <text x="280" y="195" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="%23475569">NET CONTENT:</text>
      <text x="360" y="195" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="%230f172a">180 ml</text>

      <!-- MRP with low contrast -->
      <text x="280" y="235" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="%23475569">MRP: ₹ 175/-</text>
      <text x="365" y="235" font-family="Arial, sans-serif" font-size="8.5" fill="%2394a3b8">(incl. of all taxes)</text>

      <!-- Date code on seam -->
      <text x="280" y="270" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="%23475569">MFG: 05/2026</text>
      <text x="375" y="270" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="%23475569">EXP: 04/2028</text>

      <!-- Manufacturer on curved margin (Rule 9 placement review) -->
      <text x="280" y="310" font-family="Arial, sans-serif" font-size="9" font-weight="bold" fill="%23334155">Mfd by NatureNest Consumer Products Ltd.</text>
      <text x="280" y="325" font-family="Arial, sans-serif" font-size="8" fill="%2364748b">Plot 8B, Sector 3, Pithampur Industrial Area, Dhar, MP</text>

      <!-- Consumer Care on curved periphery -->
      <text x="280" y="365" font-family="Arial, sans-serif" font-size="8.5" font-weight="bold" fill="%230284c7">Consumer Care: feedback@naturenest.co.in</text>
      <text x="280" y="380" font-family="Arial, sans-serif" font-size="8" fill="%2364748b">Ph: 0755-4098122 | Mon-Fri 10am-5pm</text>

      <!-- Review Warning Callout overlay -->
      <rect x="275" y="415" width="250" height="75" rx="6" fill="%23fefce8" stroke="%23facc15" stroke-width="1.5"/>
      <text x="290" y="435" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="%23854d0e">⚠ PHYSICAL VERIFICATION ADVISED</text>
      <text x="290" y="452" font-family="Arial, sans-serif" font-size="8.5" fill="%23713f12">Bottle specular glare reduces confidence (74%).</text>
      <text x="290" y="467" font-family="Arial, sans-serif" font-size="8" fill="%23713f12">Inspector physical inspection recommended for font height.</text>
    </svg>`
  }
};

