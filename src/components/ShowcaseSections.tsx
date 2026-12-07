"use client";

import { useState } from "react";

const STOCKISTS = [
  {
    name: "Erewhon",
    tier: "Luxury Organic Market",
    regions: "Los Angeles, Beverly Hills, Santa Monica",
    availability: "1L Gold & Cold-Bar",
  },
  {
    name: "Whole Foods Market",
    tier: "Premier Natural Grocer",
    regions: "New York, London, Austin, Chicago",
    availability: "Full Gold Portfolio",
  },
  {
    name: "Waitrose & Partners",
    tier: "Royal Warrant Purveyor",
    regions: "London, Knightsbridge, Surrey",
    availability: "1L Gold & Seasonal Nectars",
  },
  {
    name: "Carrefour Gourmet",
    tier: "Fine Food & Delicatessen",
    regions: "Paris, Dubai, Madrid, Milan",
    availability: "Full Gold Portfolio",
  },
  {
    name: "Metro Deluxe",
    tier: "Boutique Culinary Cash & Carry",
    regions: "Zürich, Geneva, Munich, Lahore",
    availability: "1L Gold & Hospitality Cases",
  },
];

const GROCER_LOGOS = [
  {
    name: "EREWHON",
    subtitle: "ORGANIC MARKET",
    icon: "eco",
  },
  {
    name: "WHOLE FOODS",
    subtitle: "MARKET",
    icon: "storefront",
  },
  {
    name: "WAITROSE & PARTNERS",
    subtitle: "FINE GROCERS",
    icon: "workspace_premium",
  },
  {
    name: "CARREFOUR GOURMET",
    subtitle: "PARIS · DUBAI",
    icon: "local_mall",
  },
  {
    name: "METRO DELUXE",
    subtitle: "CULINARY PURVEYOR",
    icon: "diamond",
  },
  {
    name: "AMAZON FRESH",
    subtitle: "EXPRESS DELIVERY",
    icon: "local_shipping",
  },
];

export default function ShowcaseSections() {
  const [locationQuery, setLocationQuery] = useState("");
  const [locateMessage, setLocateMessage] = useState("");
  const [showStockists, setShowStockists] = useState(false);
  const [vipEmail, setVipEmail] = useState("");
  const [vipMessage, setVipMessage] = useState("");

  const handleLocate = () => {
    const trimmed = locationQuery.trim();
    if (trimmed) {
      setLocateMessage(
        `Showing premier stockists near "${trimmed}" — Erewhon, Whole Foods & Carrefour Gourmet.`
      );
      setShowStockists(true);
    } else {
      setLocateMessage("Enter a city, zip, or postal code to check nearby stockists.");
    }
  };

  const handleSubscribe = () => {
    const trimmed = vipEmail.trim();
    setVipMessage(
      trimmed
        ? `Thank you — ${trimmed} has been added to The Golden Atelier list.`
        : "Please enter a valid email address."
    );
  };

  return (
    <>
      <div className="w-full bg-surface text-on-surface">
        <div className="flex flex-col w-full text-on-surface">
          {/* 2. PRODUCT PURITY & KEY HIGHLIGHTS STRIP */}
          <section
            className="w-full bg-surface-container-low border-b border-surface-container-highest/60 py-space-xl"
            id="heritage"
          >
            <div className="max-w-[1280px] mx-auto px-margin">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
                {/* Pillar 1 */}
                <div className="bg-white border border-outline-variant/60 p-space-lg rounded-xl flex items-start gap-space-md hover:border-primary/40 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-low border border-outline-variant/50 flex items-center justify-center shrink-0 text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-[26px]">
                      water_drop
                    </span>
                  </div>
                  <div className="space-y-space-xs">
                    <h4 className="font-headline-md text-[18px] leading-snug text-on-surface font-bold">
                      100% Pure Squeeze
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Zero water dilution, zero synthetic concentrates, just
                      natural liquid citrus nectar.
                    </p>
                  </div>
                </div>

                {/* Pillar 2 */}
                <div className="bg-white border border-outline-variant/60 p-space-lg rounded-xl flex items-start gap-space-md hover:border-secondary/40 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-low border border-outline-variant/50 flex items-center justify-center shrink-0 text-secondary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-[26px]">
                      do_not_disturb_on
                    </span>
                  </div>
                  <div className="space-y-space-xs">
                    <h4 className="font-headline-md text-[18px] leading-snug text-on-surface font-bold">
                      No Added Sugar
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Pure fruit fructose derived naturally from Mediterranean
                      sunshine and deep orchard loam.
                    </p>
                  </div>
                </div>

                {/* Pillar 3 */}
                <div className="bg-white border border-outline-variant/60 p-space-lg rounded-xl flex items-start gap-space-md hover:border-primary/40 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-low border border-outline-variant/50 flex items-center justify-center shrink-0 text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-[26px]">
                      shield
                    </span>
                  </div>
                  <div className="space-y-space-xs">
                    <h4 className="font-headline-md text-[18px] leading-snug text-on-surface font-bold">
                      Antioxidant Guard
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Rich in bioflavonoids, hesperidin, and 120% daily
                      recommended vitamin C potency.
                    </p>
                  </div>
                </div>

                {/* Pillar 4 */}
                <div className="bg-white border border-outline-variant/60 p-space-lg rounded-xl flex items-start gap-space-md hover:border-secondary/40 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-low border border-outline-variant/50 flex items-center justify-center shrink-0 text-secondary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-[26px]">
                      park
                    </span>
                  </div>
                  <div className="space-y-space-xs">
                    <h4 className="font-headline-md text-[18px] leading-snug text-on-surface font-bold">
                      Regenerative Groves
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      100% ethically nurtured Spanish and Mediterranean
                      family-owned heritage groves.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. THE ART OF CITRUS : Craftsmanship & Sensorial Architecture */}
          <section
            className="w-full py-space-xl relative bg-surface"
            id="taste-profile"
          >
            <div className="max-w-[1280px] mx-auto px-margin">
              {/* Section Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
                <div className="space-y-space-xs max-w-xl">
                  <span className="font-label-md text-label-md uppercase tracking-[0.22em] text-primary font-bold">
                    Terroir &amp; Extraction
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    The Science of Sun, The Art of the Pour.
                  </h2>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md leading-relaxed">
                  Unlike industrial pasteurized blends, our Gold extraction
                  gently coaxes juice from each segment, preserving subtle
                  citrus essential oils that define our signature aromatic
                  bouquet.
                </p>
              </div>

              {/* Editorial Split Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
                {/* Left Visual Side: Orchard Splash Photography */}
                <div className="lg:col-span-7 relative rounded-2xl overflow-hidden min-h-[520px] flex flex-col justify-end p-space-xl group border border-outline-variant/50 shadow-md">
                  <img
                    alt="Macro close-up photography of sun-drenched Valencia oranges with dew droplets, freshly cut juicy orange wedges splashing into sparkling clear juice droplets, sunny orchard in soft blurred background"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    src="/images/cold-extracted-oranges.jpg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#201a18]/90 via-[#201a18]/40 to-transparent" />
                  {/* Overlay Editorial Caption */}
                  <div className="relative z-10 space-y-space-xs">
                    <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-white/95 backdrop-blur-md border border-outline-variant/60 text-primary shadow-sm">
                      <span className="material-symbols-outlined text-[16px]">
                        sunny
                      </span>
                      <span className="font-label-md text-label-md uppercase tracking-wider font-bold">
                        Valencia Golden Hour Pick
                      </span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-white font-bold">
                      Cold-Extracted Within 4 Hours
                    </h3>
                    <p className="font-body-md text-body-md text-white/90 max-w-lg leading-relaxed">
                      Harvested at optimal brix balance before the Mediterranean
                      midday heat warms the groves, locking in crisp acidity,
                      natural vitamin C, and delicate floral citrus esters.
                    </p>
                  </div>
                </div>

                {/* Right Sensory Radar & Breakdown Side */}
                <div className="lg:col-span-5 bg-white border border-outline-variant/60 p-space-xl rounded-2xl flex flex-col justify-between space-y-space-xl shadow-md">
                  <div className="space-y-space-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">
                        Sommelier Organoleptic Profile
                      </span>
                      <span className="font-label-md text-label-md px-space-sm py-space-xs rounded bg-surface-container-high text-on-surface font-mono font-bold">
                        BATCH NO. 84
                      </span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                      Sensorial Matrix
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Meticulously evaluated by Nestlé beverage master tasters
                      for texture, fragrance, and finish.
                    </p>
                  </div>

                  {/* Dynamic Bar Visualizers */}
                  <div className="space-y-space-md">
                    {/* Sweetness */}
                    <div className="space-y-space-xs">
                      <div className="flex justify-between font-label-lg text-label-lg">
                        <span className="text-on-surface font-medium">
                          Natural Sweetness (Fructose)
                        </span>
                        <span className="text-primary font-bold">4.2 / 5.0</span>
                      </div>
                      <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-secondary-container to-primary rounded-full"
                          style={{ width: "84%" }}
                        />
                      </div>
                    </div>

                    {/* Acidity / Crispness */}
                    <div className="space-y-space-xs">
                      <div className="flex justify-between font-label-lg text-label-lg">
                        <span className="text-on-surface font-medium">
                          Crisp Acidity &amp; Brightness
                        </span>
                        <span className="text-tertiary font-bold">
                          3.8 / 5.0
                        </span>
                      </div>
                      <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary-fixed-dim to-tertiary rounded-full"
                          style={{ width: "76%" }}
                        />
                      </div>
                    </div>

                    {/* Aroma & Terpenes */}
                    <div className="space-y-space-xs">
                      <div className="flex justify-between font-label-lg text-label-lg">
                        <span className="text-on-surface font-medium">
                          Floral Blossom Bouquet
                        </span>
                        <span className="text-secondary font-bold">
                          4.9 / 5.0
                        </span>
                      </div>
                      <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-secondary-fixed to-secondary rounded-full"
                          style={{ width: "98%" }}
                        />
                      </div>
                    </div>

                    {/* Pulp & Viscosity */}
                    <div className="space-y-space-xs">
                      <div className="flex justify-between font-label-lg text-label-lg">
                        <span className="text-on-surface font-medium">
                          Velvety Pulp Suspension
                        </span>
                        <span className="text-primary font-bold">4.5 / 5.0</span>
                      </div>
                      <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary-container to-primary rounded-full"
                          style={{ width: "90%" }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Sommelier Note */}
                  <div className="bg-surface-container-low border border-outline-variant/60 p-space-md rounded-xl flex items-center gap-space-md">
                    <span className="material-symbols-outlined text-primary text-[28px] shrink-0">
                      wine_bar
                    </span>
                    <div className="space-y-space-xs">
                      <span className="font-label-md text-label-md uppercase tracking-wider text-primary block font-bold">
                        Master Cellar Note
                      </span>
                      <p className="font-body-md text-body-md text-on-surface italic leading-normal">
                        &ldquo;A clean, round entry with candied tangerine notes
                        opening into a refreshing, bright, slightly zesty
                        Valencia finish.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. NUTRITIONAL TRANSPARENCY & PURITY BOARD */}
          <section
            className="w-full bg-surface-container-low border-y border-surface-container-highest/60 py-space-xl relative"
            id="purity"
          >
            <div className="max-w-[1280px] mx-auto px-margin">
              <div className="text-center max-w-2xl mx-auto space-y-space-xs mb-space-xl">
                <span className="font-label-md text-label-md uppercase tracking-[0.22em] text-primary font-bold">
                  Complete Transparency
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  What Nature Intended. Nothing More.
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  We print our unvarnished nutritional profile right on the
                  iconic dark bottle. Here is the verified breakdown for every
                  glass.
                </p>
              </div>

              {/* Bento Board of Nutrition Elements */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter items-center">
                {/* Left: Verified Packaging Keyline Indicators */}
                <div className="lg:col-span-4 bg-white border border-outline-variant/60 p-space-xl rounded-2xl space-y-space-lg shadow-md">
                  <div className="flex items-center justify-between pb-space-sm border-b border-surface-container-highest">
                    <span className="font-label-lg text-label-lg uppercase tracking-wider text-on-surface font-bold">
                      Packaging Declaration
                    </span>
                    <span className="font-label-md text-label-md text-primary font-bold">
                      1L / 4 Servings
                    </span>
                  </div>

                  {/* On-bottle Nutrition Icons Graphic Recreation */}
                  <div className="space-y-space-sm">
                    <span className="font-label-md text-label-md uppercase text-outline font-semibold">
                      Each 250ml Glass Provides:
                    </span>
                    <div className="grid grid-cols-5 gap-1.5 text-center">
                      {/* Cal */}
                      <div className="bg-surface-container-low border border-outline-variant/40 p-2 rounded-lg">
                        <span className="block font-label-md text-[10px] text-outline">
                          CALORIES
                        </span>
                        <span className="block font-headline-md text-[1rem] text-on-surface font-bold mt-1">
                          110
                        </span>
                        <span className="block font-label-md text-[9px] text-primary font-bold">
                          6%
                        </span>
                      </div>
                      {/* Sugar */}
                      <div className="bg-surface-container-low border border-outline-variant/40 p-2 rounded-lg">
                        <span className="block font-label-md text-[10px] text-outline">
                          SUGARS
                        </span>
                        <span className="block font-headline-md text-[1rem] text-on-surface font-bold mt-1">
                          22g
                        </span>
                        <span className="block font-label-md text-[9px] text-secondary font-bold">
                          Fruit*
                        </span>
                      </div>
                      {/* Fat */}
                      <div className="bg-surface-container-low border border-outline-variant/40 p-2 rounded-lg">
                        <span className="block font-label-md text-[10px] text-outline">
                          FAT
                        </span>
                        <span className="block font-headline-md text-[1rem] text-on-surface font-bold mt-1">
                          0g
                        </span>
                        <span className="block font-label-md text-[9px] text-outline">
                          0%
                        </span>
                      </div>
                      {/* Sat Fat */}
                      <div className="bg-surface-container-low border border-outline-variant/40 p-2 rounded-lg">
                        <span className="block font-label-md text-[10px] text-outline">
                          SAT FAT
                        </span>
                        <span className="block font-headline-md text-[1rem] text-on-surface font-bold mt-1">
                          0g
                        </span>
                        <span className="block font-label-md text-[9px] text-outline">
                          0%
                        </span>
                      </div>
                      {/* Sodium */}
                      <div className="bg-surface-container-low border border-outline-variant/40 p-2 rounded-lg">
                        <span className="block font-label-md text-[10px] text-outline">
                          SODIUM
                        </span>
                        <span className="block font-headline-md text-[1rem] text-on-surface font-bold mt-1">
                          5mg
                        </span>
                        <span className="block font-label-md text-[9px] text-primary font-bold">
                          &lt;1%
                        </span>
                      </div>
                    </div>
                    <p className="font-body-md text-[12px] text-outline pt-space-xs leading-normal">
                      *Contains only naturally occurring sugars from fresh
                      Valencia fruit. No refined sugars, high-fructose corn
                      syrup, or stevia added.
                    </p>
                  </div>

                  <div className="pt-space-sm space-y-space-xs">
                    <div className="flex items-center gap-space-sm text-secondary">
                      <span className="material-symbols-outlined text-[20px]">
                        verified
                      </span>
                      <span className="font-label-md text-label-md uppercase tracking-wider font-bold">
                        Non-GMO Project Certified
                      </span>
                    </div>
                    <div className="flex items-center gap-space-sm text-primary">
                      <span className="material-symbols-outlined text-[20px]">
                        recycling
                      </span>
                      <span className="font-label-md text-label-md uppercase tracking-wider font-bold">
                        100% Recycled PET Bottle
                      </span>
                    </div>
                  </div>
                </div>

                {/* Middle: Full Macro Breakdown Table Card */}
                <div className="lg:col-span-5 bg-white border border-outline-variant/60 p-space-xl rounded-2xl space-y-space-md shadow-md">
                  <div className="flex items-center justify-between">
                    <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                      Micro &amp; Macro Nutrients
                    </h3>
                    <span className="font-label-md text-label-md text-outline">
                      Ref. Intake (RI)
                    </span>
                  </div>
                  <div className="space-y-space-sm font-body-md text-body-md divide-y divide-surface-container-highest">
                    <div className="flex justify-between py-space-xs">
                      <span className="text-on-surface font-medium">
                        Vitamin C (Ascorbic Acid)
                      </span>
                      <span className="text-primary font-bold">
                        72 mg (120% RDA)
                      </span>
                    </div>
                    <div className="flex justify-between py-space-xs">
                      <span className="text-on-surface font-medium">
                        Potassium
                      </span>
                      <span className="text-on-surface-variant font-medium">
                        450 mg (10% RDA)
                      </span>
                    </div>
                    <div className="flex justify-between py-space-xs">
                      <span className="text-on-surface font-medium">
                        Folate (Vitamin B9)
                      </span>
                      <span className="text-on-surface-variant font-medium">
                        36 mcg (9% RDA)
                      </span>
                    </div>
                    <div className="flex justify-between py-space-xs">
                      <span className="text-on-surface font-medium">
                        Hesperidin (Citrus Flavonoid)
                      </span>
                      <span className="text-secondary font-bold">
                        58 mg (Antioxidant)
                      </span>
                    </div>
                    <div className="flex justify-between py-space-xs">
                      <span className="text-on-surface font-medium">
                        Dietary Fiber (Soluble Pectin)
                      </span>
                      <span className="text-on-surface-variant font-medium">
                        0.8 g
                      </span>
                    </div>
                    <div className="flex justify-between py-space-xs">
                      <span className="text-on-surface font-medium">
                        Protein
                      </span>
                      <span className="text-on-surface-variant font-medium">
                        1.7 g
                      </span>
                    </div>
                  </div>
                  <div className="bg-surface-container-low border border-outline-variant/60 p-space-md rounded-xl">
                    <span className="font-label-md text-label-md text-primary uppercase tracking-widest block mb-1 font-bold">
                      Cold Micro-Stabilization
                    </span>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Gentle flash filtration maintains thermo-sensitive enzymes
                      and guarantees orchard-fresh vitality without artificial
                      preservatives.
                    </p>
                  </div>
                </div>

                {/* Right: The Quality Guarantee Stamp */}
                <div className="lg:col-span-3 space-y-space-md flex flex-col justify-center">
                  <div className="bg-gradient-to-br from-white to-surface-container-low border border-outline-variant/60 p-space-lg rounded-2xl space-y-space-sm shadow-md">
                    <div className="w-14 h-14 rounded-full bg-primary-fixed border border-primary/30 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[32px]">
                        award_star
                      </span>
                    </div>
                    <h4 className="font-headline-md text-headline-md text-on-surface font-bold">
                      The Nestlé Gold Standard
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Every production lot undergoes 74 rigorous sensory,
                      purity, and microbiological checks in Vevey, Switzerland.
                    </p>
                    <div className="pt-space-xs">
                      <span className="font-label-md text-label-md uppercase tracking-widest text-primary block font-bold">
                        Swiss Quality Assured
                      </span>
                    </div>
                  </div>

                  <div className="bg-white border border-outline-variant/60 p-space-md rounded-xl flex items-center gap-space-md shadow-sm">
                    <span className="material-symbols-outlined text-secondary text-[24px]">
                      verified_user
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block font-bold">
                        Kosher &amp; Halal
                      </span>
                      <span className="font-body-md text-[13px] text-outline">
                        Internationally certified purity
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. THE SIGNATURE GOLD PORTFOLIO : Flavor Range & Culinary Pairings */}
          <section className="w-full py-space-xl bg-surface" id="portfolio">
            <div className="max-w-[1280px] mx-auto px-margin">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
                <div className="space-y-space-xs">
                  <span className="font-label-md text-label-md uppercase tracking-[0.22em] text-primary font-bold">
                    The Gold Atelier
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    Curated Citrus &amp; Nectar Expressions
                  </h2>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
                  Explore our signature portfolio of single-origin and blended
                  fruit elixirs, designed for gastronomy pairings and discerning
                  palates.
                </p>
              </div>

              {/* Portfolio Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                {/* Flavor Card 1 (HERO ITEM: 100% Orange Gold) */}
                <div className="bg-white border-2 border-primary/40 rounded-2xl p-space-lg flex flex-col justify-between space-y-space-md shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300 relative">
                  <div className="space-y-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md px-space-sm py-space-xs rounded-full bg-primary text-white font-bold tracking-widest">
                        SIGNATURE
                      </span>
                      <span className="font-label-md text-label-md text-primary font-bold">
                        100% SQUEEZED
                      </span>
                    </div>
                    <div className="h-60 w-full flex items-center justify-center bg-surface-container-low border border-outline-variant/50 rounded-xl p-space-md relative overflow-hidden">
                      <img
                        alt="Nestle Fruita Vitals 100% Orange Gold Premium Juice Bottle"
                        className="h-52 w-full object-cover rounded-lg"
                        src="/images/orange-gold-bottle.jpg"
                      />
                    </div>
                    <div>
                      <span className="font-label-md text-label-md text-outline uppercase tracking-wider block font-bold">
                        Valencia &amp; Blood Orange
                      </span>
                      <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                        100% Orange Gold
                      </h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      The benchmark citrus. Bold, radiant acidity balanced with
                      warm blossom sweetness and velvety pulp.
                    </p>
                  </div>
                  <div className="pt-space-md space-y-space-xs bg-surface-container-low border border-outline-variant/50 p-space-md rounded-xl">
                    <span className="font-label-md text-label-md text-primary uppercase tracking-widest flex items-center gap-1 font-bold">
                      <span className="material-symbols-outlined text-[16px]">
                        restaurant
                      </span>
                      Gastronomy Pairing
                    </span>
                    <p className="font-body-md text-[13px] text-on-surface">
                      French butter viennoiserie, smoked salmon blinis, or fresh
                      goat curd crostini.
                    </p>
                  </div>
                </div>

                {/* Flavor Card 2: Royal Mango Nectar Gold */}
                <div className="bg-white border border-outline-variant/60 rounded-2xl p-space-lg flex flex-col justify-between space-y-space-md shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                  <div className="space-y-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md px-space-sm py-space-xs rounded-full bg-surface-container text-secondary tracking-widest font-bold">
                        NECTAR
                      </span>
                      <span className="font-label-md text-label-md text-outline font-semibold">
                        SEASONAL
                      </span>
                    </div>
                    <div className="h-60 w-full flex items-center justify-center bg-surface-container-low border border-outline-variant/50 rounded-xl p-space-md relative overflow-hidden">
                      <img
                        alt="A luxury dark bottle of Alphonso Mango gold nectar standing elegantly beside fresh golden mango slices against a moody obsidian studio backdrop with warm gilded amber lighting"
                        className="h-52 w-full object-cover rounded-lg"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB06YlqD7KblxDIWeQWrjLOPdm0VgbsT-vJEay7Wq6F4g2fm1beeTwEU18zTLGGQF0GDnEwglTLEjF4HiUI6wgGPkcGx2ICsAYwJbcRq5RU2qirR2mWTbzFkOxRbHOeEd1K9lVngeavW0aVr92wzNTgCN5Eyulf2dhsWY1JmIqaix3CiPQMSMO4SCtngD_52hLpJqDAdq1vAoYEwM8bVQvB1IwntBQcHJRCue4bPdE"
                      />
                    </div>
                    <div>
                      <span className="font-label-md text-label-md text-outline uppercase tracking-wider block font-bold">
                        Alphonso &amp; Chaunsa
                      </span>
                      <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                        Royal Mango Gold
                      </h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Sumptuous, velvet-thick nectar dripping with tropical
                      honey notes and ripe fragrance.
                    </p>
                  </div>
                  <div className="pt-space-md space-y-space-xs bg-surface-container-low border border-outline-variant/50 p-space-md rounded-xl">
                    <span className="font-label-md text-label-md text-primary uppercase tracking-widest flex items-center gap-1 font-bold">
                      <span className="material-symbols-outlined text-[16px]">
                        restaurant
                      </span>
                      Gastronomy Pairing
                    </span>
                    <p className="font-body-md text-[13px] text-on-surface">
                      Spiced pan-seared duck breast, coconut sticky rice, or
                      aged Manchego.
                    </p>
                  </div>
                </div>

                {/* Flavor Card 3: Crisp Apple Orchard Gold */}
                <div className="bg-white border border-outline-variant/60 rounded-2xl p-space-lg flex flex-col justify-between space-y-space-md shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                  <div className="space-y-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md px-space-sm py-space-xs rounded-full bg-surface-container text-tertiary tracking-widest font-bold">
                        CLARIFIED
                      </span>
                      <span className="font-label-md text-label-md text-outline font-semibold">
                        100% PURE
                      </span>
                    </div>
                    <div className="h-60 w-full flex items-center justify-center bg-surface-container-low border border-outline-variant/50 rounded-xl p-space-md relative overflow-hidden">
                      <img
                        alt="Nestle Fruita Vitals Orchard Apple Gold luxury dark bottle beside crisp red and green heirloom apples"
                        className="h-52 w-full object-cover rounded-lg"
                        src="/images/apple-gold-bottle.jpg"
                      />
                    </div>
                    <div>
                      <span className="font-label-md text-label-md text-outline uppercase tracking-wider block font-bold">
                        Crisp Pink Lady &amp; Honeycrisp
                      </span>
                      <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                        Orchard Apple Gold
                      </h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Prismatic crystalline clarity with invigorating crunch,
                      gentle tannins, and effervescent snap.
                    </p>
                  </div>
                  <div className="pt-space-md space-y-space-xs bg-surface-container-low border border-outline-variant/50 p-space-md rounded-xl">
                    <span className="font-label-md text-label-md text-primary uppercase tracking-widest flex items-center gap-1 font-bold">
                      <span className="material-symbols-outlined text-[16px]">
                        restaurant
                      </span>
                      Gastronomy Pairing
                    </span>
                    <p className="font-body-md text-[13px] text-on-surface">
                      Pork tenderloin with fennel, sharp English cheddar, or
                      warm walnut brioche.
                    </p>
                  </div>
                </div>

                {/* Flavor Card 4: Exotic Guava & Pink Grapefruit */}
                <div className="bg-white border border-outline-variant/60 rounded-2xl p-space-lg flex flex-col justify-between space-y-space-md shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                  <div className="space-y-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md px-space-sm py-space-xs rounded-full bg-surface-container text-primary tracking-widest font-bold">
                        BOTANICAL
                      </span>
                      <span className="font-label-md text-label-md text-outline font-semibold">
                        LIMITED
                      </span>
                    </div>
                    <div className="h-60 w-full flex items-center justify-center bg-surface-container-low border border-outline-variant/50 rounded-xl p-space-md relative overflow-hidden">
                      <img
                        alt="Nestle Fruita Vitals Guava Grapefruit Gold luxury dark bottle beside ruby red grapefruit and pink guava"
                        className="h-52 w-full object-cover rounded-lg"
                        src="/images/guava-grapefruit-bottle.jpg"
                      />
                    </div>
                    <div>
                      <span className="font-label-md text-label-md text-outline uppercase tracking-wider block font-bold">
                        Pink Guava &amp; Ruby Red
                      </span>
                      <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                        Guava Grapefruit Gold
                      </h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Intriguing bittersweet symphony. Aromatic pink guava
                      creaminess cut by crisp ruby citrus pith.
                    </p>
                  </div>
                  <div className="pt-space-md space-y-space-xs bg-surface-container-low border border-outline-variant/50 p-space-md rounded-xl">
                    <span className="font-label-md text-label-md text-primary uppercase tracking-widest flex items-center gap-1 font-bold">
                      <span className="material-symbols-outlined text-[16px]">
                        restaurant
                      </span>
                      Gastronomy Pairing
                    </span>
                    <p className="font-body-md text-[13px] text-on-surface">
                      Cured seabass crudo, spicy tuna tartare, or dark
                      single-origin chocolate.
                    </p>
                  </div>
                </div>

                {/* Flavor Card 5: Royal Pomegranate Gold */}
                <div className="bg-white border border-outline-variant/60 rounded-2xl p-space-lg flex flex-col justify-between space-y-space-md shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                  <div className="space-y-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md px-space-sm py-space-xs rounded-full bg-surface-container text-primary tracking-widest font-bold">
                        ANTIOXIDANT
                      </span>
                      <span className="font-label-md text-label-md text-outline font-semibold">
                        RESERVE
                      </span>
                    </div>
                    <div className="h-60 w-full flex items-center justify-center bg-surface-container-low border border-outline-variant/50 rounded-xl p-space-md relative overflow-hidden">
                      <img
                        alt="Nestle Fruita Vitals Royal Pomegranate Gold luxury dark bottle beside ruby pomegranate halves"
                        className="h-52 w-full object-cover rounded-lg"
                        src="/images/pomegranate-gold-bottle.jpg"
                      />
                    </div>
                    <div>
                      <span className="font-label-md text-label-md text-outline uppercase tracking-wider block font-bold">
                        Kandahar Ruby Pomegranate
                      </span>
                      <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                        Royal Pomegranate Gold
                      </h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Deep jewel-toned elixir bursting with tart ruby arils,
                      velvety tannins, and rich polyphenol depth.
                    </p>
                  </div>
                  <div className="pt-space-md space-y-space-xs bg-surface-container-low border border-outline-variant/50 p-space-md rounded-xl">
                    <span className="font-label-md text-label-md text-primary uppercase tracking-widest flex items-center gap-1 font-bold">
                      <span className="material-symbols-outlined text-[16px]">
                        restaurant
                      </span>
                      Gastronomy Pairing
                    </span>
                    <p className="font-body-md text-[13px] text-on-surface">
                      Charred lamb chops, burrata with pistachio dukkah, or
                      pistachio baklava.
                    </p>
                  </div>
                </div>

                {/* Flavor Card 6: Velvet Peach Gold */}
                <div className="bg-white border border-outline-variant/60 rounded-2xl p-space-lg flex flex-col justify-between space-y-space-md shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                  <div className="space-y-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md px-space-sm py-space-xs rounded-full bg-surface-container text-secondary tracking-widest font-bold">
                        NECTAR
                      </span>
                      <span className="font-label-md text-label-md text-outline font-semibold">
                        HARVEST
                      </span>
                    </div>
                    <div className="h-60 w-full flex items-center justify-center bg-surface-container-low border border-outline-variant/50 rounded-xl p-space-md relative overflow-hidden">
                      <img
                        alt="Nestle Fruita Vitals Velvet Peach Gold luxury dark bottle beside ripe golden peaches"
                        className="h-52 w-full object-cover rounded-lg"
                        src="/images/peach-gold-bottle.jpg"
                      />
                    </div>
                    <div>
                      <span className="font-label-md text-label-md text-outline uppercase tracking-wider block font-bold">
                        Swat Valley Golden Peach
                      </span>
                      <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                        Velvet Peach Gold
                      </h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Silky orchard-pressed stone fruit nectar with delicate
                      floral honeyed warmth and a clean finish.
                    </p>
                  </div>
                  <div className="pt-space-md space-y-space-xs bg-surface-container-low border border-outline-variant/50 p-space-md rounded-xl">
                    <span className="font-label-md text-label-md text-primary uppercase tracking-widest flex items-center gap-1 font-bold">
                      <span className="material-symbols-outlined text-[16px]">
                        restaurant
                      </span>
                      Gastronomy Pairing
                    </span>
                    <p className="font-body-md text-[13px] text-on-surface">
                      Prosciutto-wrapped melon, almond frangipane tart, or
                      chilled mascarpone cream.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. THE SERVING RITUAL : "The Golden Spritz" Mixology */}
          <section
            className="w-full bg-surface-container-low border-y border-surface-container-highest/60 py-space-xl"
            id="ritual"
          >
            <div className="max-w-[1280px] mx-auto px-margin">
              <div className="bg-white border border-outline-variant/60 rounded-3xl p-space-xl lg:p-space-xl shadow-lg">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
                  {/* Ritual Story Left */}
                  <div className="lg:col-span-6 space-y-space-lg">
                    <div className="space-y-space-xs">
                      <span className="font-label-md text-label-md uppercase tracking-[0.22em] text-primary font-bold">
                        The Golden Atelier Ritual
                      </span>
                      <h2 className="font-headline-lg text-headline-lg text-on-surface">
                        Signature Serve:
                        <br />
                        The Golden Spritz.
                      </h2>
                      <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                        Elevate everyday refreshment into a multisensory
                        aperitif. An alcohol-free ritual crafted for celebratory
                        dinners and mindful toasts.
                      </p>
                    </div>

                    {/* Steps Stack */}
                    <div className="space-y-space-md">
                      <div className="flex items-start gap-space-md p-space-sm rounded-xl hover:bg-surface-container-low transition-colors">
                        <span className="w-8 h-8 rounded-full bg-primary text-white font-label-md text-label-md flex items-center justify-center shrink-0 font-bold">
                          1
                        </span>
                        <div>
                          <h4 className="font-headline-md text-[17px] text-on-surface font-bold">
                            Chilled Stemware
                          </h4>
                          <p className="font-body-md text-body-md text-on-surface-variant">
                            Fill a heavy crystal goblet or Collins glass with
                            clear artisanal ice spheres.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-space-md p-space-sm rounded-xl hover:bg-surface-container-low transition-colors">
                        <span className="w-8 h-8 rounded-full bg-surface-container border border-primary/30 text-primary font-label-md text-label-md flex items-center justify-center shrink-0 font-bold">
                          2
                        </span>
                        <div>
                          <h4 className="font-headline-md text-[17px] text-on-surface font-bold">
                            The Gold Pour
                          </h4>
                          <p className="font-body-md text-body-md text-on-surface-variant">
                            Pour 150ml of chilled Nestlé Fruita Vitals Orange
                            Gold gently over the ice.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-space-md p-space-sm rounded-xl hover:bg-surface-container-low transition-colors">
                        <span className="w-8 h-8 rounded-full bg-surface-container border border-primary/30 text-primary font-label-md text-label-md flex items-center justify-center shrink-0 font-bold">
                          3
                        </span>
                        <div>
                          <h4 className="font-headline-md text-[17px] text-on-surface font-bold">
                            Sparkling Lift &amp; Botanical Garnish
                          </h4>
                          <p className="font-body-md text-body-md text-on-surface-variant">
                            Top with 50ml sparkling mountain mineral water.
                            Garnish with a torched sprig of fresh rosemary and a
                            wheel of dehydrated blood orange.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-space-xs">
                      <a
                        className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-tertiary transition-colors font-bold"
                        href="#ritual"
                      >
                        <span>Download Sommelier Mocktail Lookbook (PDF)</span>
                        <span className="material-symbols-outlined text-[18px]">
                          download
                        </span>
                      </a>
                    </div>
                  </div>

                  {/* Ritual Visual Showcase Right */}
                  <div className="lg:col-span-6">
                    <div className="relative rounded-2xl overflow-hidden shadow-xl bg-surface-container-lowest border border-outline-variant/60">
                      <img
                        alt="Luxury signature citrus mocktail served in a vintage crystal goblet with ice spheres, fresh rosemary sprig, dried orange slice on dark marble countertop with subtle ambient backlighting"
                        className="w-full h-[460px] object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmYkOMcBVORmHctIqre2Q8Ub0laSO5-LD1NkY-vOV-_lgMqZ3K8ZqS0rWsessZp9o28mnMPrjqKj81p0xlA5HnUQOxT73am6nKvNQvxNsTNE4QwuldD6tGBfj9Bn3LD6aPYsV6-pKFemuyBE4W4aWM9yxJ41hctrmQ5PfcWS5I28iIEGKtr555bMG-gDmAsT4vqmNX-maq9NcpAg_LKZBcle7F8_nrpr9fu3df7ec"
                      />
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#201a18]/90 via-[#201a18]/70 to-transparent p-space-lg flex justify-between items-end">
                        <div>
                          <span className="font-label-md text-label-md uppercase text-secondary-fixed tracking-widest block font-bold">
                            Signature Mixology
                          </span>
                          <span className="font-headline-md text-headline-md text-white font-bold">
                            The Golden Spritz Ritual
                          </span>
                        </div>
                        <span className="font-label-md text-label-md px-space-md py-space-xs rounded-full bg-white/95 border border-outline-variant/60 text-primary font-bold shadow-sm">
                          0.0% ABV
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 7. SOMMELIER ACCLAIM & CRITICS REVIEWS */}
          <section className="w-full py-space-xl bg-surface">
            <div className="max-w-[1280px] mx-auto px-margin">
              <div className="text-center max-w-xl mx-auto space-y-space-xs mb-space-xl">
                <div className="flex items-center justify-center gap-space-xs text-primary">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <span
                      key={star}
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  Critically Acclaimed
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Rated 4.9/5 across over 12,000 discerning luxury gastronomy
                  patrons and culinary directors.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                {/* Review 1 */}
                <div className="bg-white border border-outline-variant/60 p-space-xl rounded-2xl space-y-space-md flex flex-col justify-between shadow-md">
                  <div className="space-y-space-sm">
                    <span className="material-symbols-outlined text-primary text-[32px]">
                      format_quote
                    </span>
                    <p className="font-body-md text-body-md text-on-surface italic leading-relaxed">
                      &ldquo;The balance of vibrant acidity and natural citrus
                      essential oils sets Fruita Vitals Gold leagues apart from
                      common packaged juices. It genuinely tastes like morning in
                      an Andalusian grove.&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-space-md pt-space-md border-t border-surface-container-highest">
                    <div className="w-10 h-10 rounded-full bg-primary text-white font-bold flex items-center justify-center font-label-md">
                      MP
                    </div>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block font-bold">
                        Chef Marco Pellegrini
                      </span>
                      <span className="font-label-md text-label-md text-outline">
                        Executive Chef, L&apos;Agrume Zürich
                      </span>
                    </div>
                  </div>
                </div>

                {/* Review 2 */}
                <div className="bg-white border border-outline-variant/60 p-space-xl rounded-2xl space-y-space-md flex flex-col justify-between shadow-md">
                  <div className="space-y-space-sm">
                    <span className="material-symbols-outlined text-primary text-[32px]">
                      format_quote
                    </span>
                    <p className="font-body-md text-body-md text-on-surface italic leading-relaxed">
                      &ldquo;Finally, a luxury orange juice with zero added
                      syrups that doesn&apos;t shy away from authentic pulp
                      texture. The dark bottle packaging preserves that pristine
                      fresh flavor until the final sip.&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-space-md pt-space-md border-t border-surface-container-highest">
                    <div className="w-10 h-10 rounded-full bg-secondary text-white font-bold flex items-center justify-center font-label-md">
                      EL
                    </div>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block font-bold">
                        Elena Larsson
                      </span>
                      <span className="font-label-md text-label-md text-outline">
                        Certified Sommelier &amp; Beverage Critic
                      </span>
                    </div>
                  </div>
                </div>

                {/* Review 3 */}
                <div className="bg-white border border-outline-variant/60 p-space-xl rounded-2xl space-y-space-md flex flex-col justify-between shadow-md">
                  <div className="space-y-space-sm">
                    <span className="material-symbols-outlined text-primary text-[32px]">
                      format_quote
                    </span>
                    <p className="font-body-md text-body-md text-on-surface italic leading-relaxed">
                      &ldquo;An irreplaceable component of our five-star morning
                      breakfast service. Guests constantly inquire if we squeeze
                      it fresh in the kitchen. A brilliant achievement by
                      Nestlé.&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-space-md pt-space-md border-t border-surface-container-highest">
                    <div className="w-10 h-10 rounded-full bg-tertiary text-white font-bold flex items-center justify-center font-label-md">
                      JH
                    </div>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block font-bold">
                        Julian Hayes
                      </span>
                      <span className="font-label-md text-label-md text-outline">
                        Beverage Director, The Grand Palace
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 8. WHERE TO BUY & RETAIL FINDER / CTA BANNER */}
          <section
            className="w-full py-space-xl bg-gradient-to-b from-surface to-surface-container-low relative overflow-hidden border-t border-surface-container-highest/60"
            id="boutiques"
          >
            {/* Warm Radial Glow */}
            <div className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-full max-w-4xl h-80 bg-gradient-to-t from-primary-fixed/40 via-secondary-fixed/30 to-transparent blur-3xl" />
            <div className="max-w-[1280px] mx-auto px-margin relative z-10 space-y-space-xl">
              {/* High-Impact CTA Box */}
              <div className="bg-gradient-to-r from-surface-container-low via-white to-surface-container-low border border-outline-variant/60 p-space-xl lg:p-space-xl rounded-3xl shadow-xl flex flex-col lg:flex-row items-center justify-between gap-space-xl">
                <div className="space-y-space-sm max-w-xl text-center lg:text-left">
                  <span className="font-label-md text-label-md uppercase tracking-[0.22em] text-primary font-bold">
                    The Gold Pour Awaits
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    Experience Citrus at its Pinnacle.
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    Available at select luxury purveyors, gourmet grocers, and
                    premium online delivery platforms worldwide.
                  </p>
                </div>

                {/* Store Locator Input Form */}
                <div className="w-full lg:max-w-md bg-white border border-outline-variant/60 p-space-lg rounded-2xl space-y-space-md shadow-md">
                  <span className="font-label-md text-label-md uppercase tracking-wider text-primary block font-bold">
                    Find a Boutique Near You
                  </span>
                  <div className="flex items-center gap-space-xs bg-surface-container-low rounded-lg p-space-xs border border-outline-variant/40">
                    <span className="material-symbols-outlined text-outline ml-space-xs">
                      location_on
                    </span>
                    <input
                      className="bg-transparent text-on-surface placeholder:text-outline text-body-md font-body-md w-full py-space-xs px-space-xs focus:outline-none"
                      placeholder="Enter City, Zip or Postal Code"
                      type="text"
                      value={locationQuery}
                      onChange={(e) => setLocationQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleLocate();
                        }
                      }}
                    />
                    <button
                      className="bg-primary text-white px-space-md py-space-xs rounded-md font-label-md text-label-md uppercase tracking-wider hover:bg-tertiary transition-colors shrink-0 font-bold shadow-sm"
                      type="button"
                      onClick={handleLocate}
                    >
                      Locate
                    </button>
                  </div>
                  {locateMessage && (
                    <p className="font-body-md text-[12px] text-primary">
                      {locateMessage}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-outline font-label-md text-label-md">
                    <span>Also on Amazon Fresh &amp; Deliveroo</span>
                    <button
                      type="button"
                      onClick={() => setShowStockists((prev) => !prev)}
                      className="text-primary hover:underline font-bold cursor-pointer"
                    >
                      {showStockists ? "Hide Stockists ↑" : "View Stockists →"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Expandable Stockists Directory */}
              {showStockists && (
                <div
                  id="stockists-directory"
                  className="bg-white border border-outline-variant/60 rounded-2xl p-space-lg shadow-lg space-y-space-md"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs border-b border-surface-container-highest pb-space-sm">
                    <div>
                      <span className="font-label-md text-label-md uppercase tracking-widest text-primary font-bold block">
                        Authorized Luxury Stockists
                      </span>
                      <h3 className="font-headline-md text-[20px] text-on-surface font-bold">
                        {locationQuery.trim()
                          ? `Premier Boutiques Serving "${locationQuery.trim()}"`
                          : "Global Flagship Purveyors"}
                      </h3>
                    </div>
                    <span className="font-label-md text-label-md px-space-sm py-space-xs rounded-full bg-surface-container-low border border-outline-variant/50 text-secondary font-bold self-start sm:self-auto">
                      5 Flagship Partners + Express Delivery
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
                    {STOCKISTS.map((stockist) => (
                      <div
                        key={stockist.name}
                        className="bg-surface-container-low border border-outline-variant/50 rounded-xl p-space-md flex flex-col justify-between space-y-space-sm"
                      >
                        <div className="space-y-1">
                          <span className="font-label-md text-[10px] uppercase tracking-wider text-primary font-bold block">
                            {stockist.tier}
                          </span>
                          <h4 className="font-headline-md text-[16px] text-on-surface font-bold">
                            {stockist.name}
                          </h4>
                          <p className="font-body-md text-[12px] text-on-surface-variant">
                            {stockist.regions}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 font-label-md text-[10px] uppercase tracking-wider text-secondary font-bold bg-white px-2 py-1 rounded border border-outline-variant/40 w-fit">
                          <span className="material-symbols-outlined text-[13px]">
                            check_circle
                          </span>
                          {stockist.availability}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Retail Partners Logos Marquee */}
              <div className="text-center space-y-space-md pt-space-lg">
                <span className="font-label-md text-label-md uppercase tracking-[0.22em] text-outline block font-bold">
                  Featured at Prestigious Grocers
                </span>
                <div className="relative w-full overflow-hidden py-space-sm [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                  <div className="animate-grocer-marquee gap-space-lg items-center">
                    {[...GROCER_LOGOS, ...GROCER_LOGOS].map((grocer, idx) => (
                      <div
                        key={`${grocer.name}-${idx}`}
                        className="flex items-center gap-space-sm px-space-lg py-space-sm rounded-xl bg-white/90 border border-outline-variant/60 shadow-sm shrink-0 hover:border-primary/50 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-surface-container-low border border-outline-variant/50 flex items-center justify-center text-primary shrink-0">
                          <span className="material-symbols-outlined text-[20px]">
                            {grocer.icon}
                          </span>
                        </div>
                        <div className="text-left">
                          <span className="block font-headline-md text-[15px] tracking-[0.12em] text-on-surface font-bold leading-tight whitespace-nowrap">
                            {grocer.name}
                          </span>
                          <span className="block font-label-md text-[9px] tracking-[0.18em] text-outline uppercase font-semibold whitespace-nowrap">
                            {grocer.subtitle}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="w-full bg-surface-container-low pt-space-xl pb-space-xl border-t border-surface-container-highest/60">
        <div className="max-w-[1280px] mx-auto px-margin">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter mb-space-xl">
            <div className="lg:col-span-4 space-y-space-md">
              <div className="flex items-center gap-space-sm">
                <img
                  alt="Nestle Fruita Vitals Logo"
                  className="h-9 w-9 object-contain"
                  src="/images/nesfruita-logo.svg"
                />
                <span className="font-headline-md text-[18px] tracking-tight text-on-surface font-bold">
                  FRUITA VITALS
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                The zenith of liquid luxury. Crafted exclusively with
                sun-ripened Valencia and blood oranges, yielding velvety
                texture, opulent vitality, and zero added sugars.
              </p>
              <div className="flex items-center gap-space-sm pt-space-xs">
                <span className="font-label-md text-label-md px-space-sm py-space-xs rounded-full bg-white border border-outline-variant/60 text-primary font-bold shadow-sm">
                  100% ORANGE
                </span>
                <span className="font-label-md text-label-md px-space-sm py-space-xs rounded-full bg-white border border-outline-variant/60 text-secondary font-bold shadow-sm">
                  NO ADDED SUGAR
                </span>
                <span className="font-label-md text-label-md px-space-sm py-space-xs rounded-full bg-white border border-outline-variant/60 text-on-surface font-bold shadow-sm">
                  COLD CRAFTED
                </span>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-space-sm">
              <h4 className="font-label-lg text-label-lg uppercase tracking-wider text-primary font-bold">
                The Brand
              </h4>
              <ul className="space-y-space-xs">
                <li className="font-body-md text-body-md">
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors"
                    href="#heritage"
                  >
                    The Gold Standard
                  </a>
                </li>
                <li className="font-body-md text-body-md">
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors"
                    href="#taste-profile"
                  >
                    Heritage &amp; Craft
                  </a>
                </li>
                <li className="font-body-md text-body-md">
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors"
                    href="#taste-profile"
                  >
                    Sommelier Tasting Notes
                  </a>
                </li>
                <li className="font-body-md text-body-md">
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors"
                    href="#portfolio"
                  >
                    Press &amp; Accolades
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-space-sm">
              <h4 className="font-label-lg text-label-lg uppercase tracking-wider text-primary font-bold">
                Integrity
              </h4>
              <ul className="space-y-space-xs">
                <li className="font-body-md text-body-md">
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors"
                    href="#purity"
                  >
                    Nutritional Purity
                  </a>
                </li>
                <li className="font-body-md text-body-md">
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors"
                    href="#heritage"
                  >
                    Farmers Pledge
                  </a>
                </li>
                <li className="font-body-md text-body-md">
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors"
                    href="#heritage"
                  >
                    Regenerative Orchards
                  </a>
                </li>
                <li className="font-body-md text-body-md">
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors"
                    href="#purity"
                  >
                    Zero Waste Bottling
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-space-sm">
              <h4 className="font-label-lg text-label-lg uppercase tracking-wider text-primary font-bold">
                The Golden Atelier
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Subscribe for private invitations to seasonal releases, bespoke
                mocktail mixology, and culinary pairings.
              </p>
              <form
                className="space-y-space-xs"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubscribe();
                }}
              >
                <div className="flex items-stretch gap-space-xs">
                  <input
                    className="flex-1 bg-white border border-outline-variant/60 px-space-md py-space-sm rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors shadow-sm"
                    placeholder="Enter your VIP email address"
                    type="email"
                    value={vipEmail}
                    onChange={(e) => setVipEmail(e.target.value)}
                  />
                  <button
                    className="px-space-md py-space-sm bg-primary text-white font-label-md text-label-md uppercase tracking-wider rounded-lg hover:bg-tertiary transition-all flex items-center justify-center font-bold shadow-sm"
                    type="button"
                    onClick={handleSubscribe}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
                {vipMessage ? (
                  <span className="font-label-md text-[11px] text-primary block">
                    {vipMessage}
                  </span>
                ) : (
                  <span className="font-label-md text-[11px] text-outline block">
                    Discreet delivery. Unsubscribe at your preference.
                  </span>
                )}
              </form>
            </div>
          </div>

          <div className="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md text-outline border-t border-surface-container-highest/60">
            <p className="font-body-md text-[13px]">
              © 2024 Nestlé Fruita Vitals. All rights reserved. Nestlé S.A.
              Vevey, Switzerland.
            </p>
            <div className="flex items-center gap-space-lg font-label-md text-label-md uppercase tracking-wider">
              <a
                className="text-outline hover:text-primary transition-colors"
                href="#purity"
              >
                Privacy Policy
              </a>
              <a
                className="text-outline hover:text-primary transition-colors"
                href="#ritual"
              >
                Terms of Ritual
              </a>
              <a
                className="text-outline hover:text-primary transition-colors"
                href="#purity"
              >
                Nutrition Declarations
              </a>
              <a
                className="text-outline hover:text-primary transition-colors"
                href="#boutiques"
              >
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
