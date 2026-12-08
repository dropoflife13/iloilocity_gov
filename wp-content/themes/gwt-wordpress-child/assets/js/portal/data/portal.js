/* ==========================================================================
   Verified Iloilo City Portal Datasets
   ========================================================================== */

export const BIDS = [
  [378, "Construction of 3-Storey 6-Classroom Building at Iloilo River Plains Integrated School", "24-145", "Infrastructure", "Oct 28, 2026", "Nov 11, 2026"],
  [377, "Construction of 3-Storey 6-Classroom Building at Iloilo Central Elementary School", "24-144", "Infrastructure", "Oct 28, 2026", "Nov 11, 2026"],
  [376, "Rehabilitation of Local Road at Barangay Abeto Mirasol Taft South", "24-143", "Infrastructure", "Oct 28, 2026", "Nov 11, 2026"],
  [375, "Concreting of Road at Barangay Hinactacan, Lapaz", "24-142", "Infrastructure", "Oct 28, 2026", "Nov 11, 2026"],
  [374, "Rehabilitation of Local Road at Barangay Bolilao, Mandurriao", "24-141", "Infrastructure", "Oct 28, 2026", "Nov 11, 2026"],
  [373, "Construction of Drainage System at Brgy. Balabago (Alta Tierra), Jaro", "24-140", "Infrastructure", "Oct 31, 2026", "Nov 11, 2026"],
  [372, "Construction of School Physical Education Multi-Purpose Facility at Tabucan Elementary School", "24-139", "Infrastructure", "Oct 31, 2026", "Nov 11, 2026"],
  [371, "Construction of Drainage System at Brgy. Dungon A, Jaro", "24-138", "Infrastructure", "Oct 31, 2026", "Nov 11, 2026"],
  [370, "Construction of Drainage System at Brgy. Bitoon, Jaro", "24-137", "Infrastructure", "Oct 31, 2026", "Nov 11, 2026"],
  [366, "Supply and Delivery of Office Supplies and Materials", "CMB-411A", "Goods", "Oct 29, 2026", "Nov 10, 2026"],
  [365, "Supply and Delivery of Trauma Bag", "CMB-410", "Goods", "Oct 29, 2026", "Nov 10, 2026"]
];

export const PERMITS = {
  portalUrl: "https://bpbc.ibpls.com/cityofiloiloiloilo/",
  cards: [
    ["Permit Requirements", "Review documentary checklists for new business registrations, barangay clearances, and annual renewals.", "#obo", "Check OBO endorsements", "list"],
    ["Application Process", "Follow the streamlined 5-step eLGU-BPLS workflow from filing and assessment to online or offsite payment.", "#charter", "View Citizen’s Charter", "steps"],
    ["Official Portal & Assistance", "Visit the official Iloilo City eLGU-BPLS portal or coordinate directly with the Business Permit and Licensing Division.", "https://bpbc.ibpls.com/cityofiloiloiloilo/", "Open official iBPLS portal", "dl"]
  ],
  checklists: {
    "new": {
      title: "Requirements for New Business Permit",
      items: [
        "DTI Business Name Registration (sole proprietorship) or SEC Certificate & Articles (corporation/partnership) or CDA (cooperative)",
        "Barangay Business Clearance from the host barangay",
        "Contract of Lease or Proof of Ownership / Tax Declaration",
        "City Zoning / Locational Clearance and Office of the Building Official (OBO) Occupancy/Business Endorsement",
        "Bureau of Fire Protection (BFP) Fire Safety Inspection Certificate (FSIC) & Sanitary Permit"
      ]
    },
    "renew": {
      title: "Requirements for Annual Business Permit Renewal",
      items: [
        "Previous Year’s Mayor’s Permit and Official Receipt",
        "Sworn Statement of Gross Sales / Receipts for the preceding calendar year (with Audited Financial Statement or ITR/VAT returns)",
        "Updated Barangay Clearance for Business Renewal",
        "Valid Fire Safety Inspection Certificate (FSIC) and Sanitary / Environmental Clearances",
        "Community Tax Certificate (Cedula) and applicable regulatory endorsements"
      ]
    }
  }
};

export const OBO_FORMS = [
  { name: "Business Permit (OBO Endorsement)", code: "OBO-BP-01", note: "Building safety and occupancy compliance endorsement for business permit renewal and new filings." },
  { name: "Occupancy Permit", code: "OBO-OP-02", note: "Certificate of Occupancy application and completion inspection checklist prior to building use." },
  { name: "Amendatory Permit", code: "OBO-AP-03", note: "Application for revisions or modifications to previously approved building plans." },
  { name: "Old Structures", code: "OBO-OS-04", note: "Structural stability inspection and certification forms for existing or heritage buildings." },
  { name: "Electrical Special Permits", code: "OBO-EL-05", note: "Temporary or special electrical wiring, service entrance, and load permits." },
  { name: "Demolition Permits", code: "OBO-DP-06", note: "Clearance, safety fencing plan, and demolition application checklist." },
  { name: "Billboard Permit", code: "OBO-BB-07", note: "Signage, structural wind-load, and outdoor display permit application forms." },
  { name: "ERI Accelerograph", code: "OBO-EA-08", note: "Earthquake Recording Instrumentation (ERI) compliance forms for qualifying high-rise structures." },
  { name: "Ground Preparation and Excavation Permit", code: "OBO-GP-09", note: "Site grading, shoring, and excavation safety clearance forms." },
  { name: "Mechanical Permit", code: "OBO-MP-10", note: "HVAC, elevator, boiler, and mechanical equipment installation permit forms." },
  { name: "Scaffolding Permit", code: "OBO-SP-11", note: "Temporary scaffolding erection safety and pedestrian protection clearance." },
  { name: "Solar Telco Permit", code: "OBO-ST-12", note: "Rooftop solar photovoltaic and telecommunications tower installation forms." }
];

export const PPP_DATA = [
  ["Lease Agreement – Public Markets – SM Prime and ICG (redacted)", ["Lease Agreement Document"]],
  ["USWAG Condominium – EON and Iloilo City Government", ["Bid 1", "Bid 2", "Bid 3"]],
  ["Iloilo City Integrated Solid Waste Management Facility Project", ["Bid 1"]],
  ["Invitation for Comparative Proposals: Iloilo Bulk Water Supply", ["Bid 1", "Bid 2", "Bid 3", "Bid 4", "Bid 5", "Bid 6"]],
  ["Guimaras Ferry Terminal – Double Dragon and ICG", ["Bid 1"]]
];

export const LGSF_DATA = [
  "3rd Quarter Ended 2026",
  "2nd Quarter Ended 2026",
  "1st Quarter 2026",
  "4th Quarter 2025",
  "3rd Quarter 2025",
  "2nd Quarter Ended 2025",
  "2nd Quarter 2025",
  "1st Quarter Ended 2025",
  "1st Quarter 2025"
];

export const CHARTER_DIVISIONS = [
  ["Economic Services", "Business registration, market stalls, local investment facilitation, and city revenue assessments.", "Economic Services Charter (ARTA R.A. 11032)"],
  ["General Admin Services", "Civil registry certifications, human resource records, city treasurer receipts, and public documents.", "General Admin Services Charter (ARTA R.A. 11032)"],
  ["Social Services", "Health clinics, CSWDO assistance, senior citizen & PWD IDs, and scholarship endorsements.", "Social Services Charter (ARTA R.A. 11032)"]
];

export const HISTORY_ERAS = [
  {
    era: "Pre-Colonial Era (before 1566) — Irong-Irong",
    text: "Long before Spanish contact, indigenous Ati communities and Malayan settlers thrived along the Batiano and Iloilo rivers. The city's name comes from 'irong-irong,' describing the nose-shaped promontory where the waterways meet."
  },
  {
    era: "Spanish Colonial Era (1566–1898) — La Muy Noble Ciudad",
    text: "Spanish settlement in Panay began under Miguel López de Legazpi in 1566, later anchored at Fort San Pedro. After opening to international trade in 1855, Iloilo prospered through sugar exports and handwoven hablon textiles, earning the title 'La Muy Leal y Noble Ciudad de Iloilo' from Queen Regent Maria Cristina in 1889."
  },
  {
    era: "Revolutionary, American & Commonwealth Era — Charter Day (1898–1946)",
    text: "Iloilo served as the seat of the Federal State of the Visayas in 1898 before American administration established schools, hospitals, and civic infrastructure. Under Commonwealth Act No. 158, Iloilo was formally inaugurated as a chartered city on August 25, 1937 (Iloilo City Charter Day), uniting Iloilo, Jaro, La Paz, Mandurriao, Molo, and Arevalo."
  },
  {
    era: "Post-War Growth & Highly Urbanized City (1946–1999)",
    text: "Iloilo City rebuilt its commercial port, public markets, and renowned universities across the Visayas. On December 22, 1979, Iloilo City was formally classified as a Highly Urbanized City (HUC), strengthening local fiscal and administrative autonomy."
  },
  {
    era: "Modern Smart City & Bike Capital Renaissance (2000s–Present)",
    text: "Transformative civic projects—the Iloilo River Esplanade, Iloilo Convention Center, Iloilo Business Park, and an extensive protected bike-lane network—have made Iloilo a model sustainable metropolis, recognized as the Bike Capital of the Philippines and a UNESCO Creative City of Gastronomy."
  }
];

export const HISTORY_SIGNIFICANCE = [
  ["Major Trading Port", "Historic international port linking Panay and Western Visayas with Asian and European maritime commerce since 1855."],
  ["Birthplace of Visayan Self-Rule", "Center of revolutionary governance in the Visayas and home to national heroes such as Graciano López Jaena and Teresa Magbanua."],
  ["Architectural & Church Heritage", "Known for Spanish-era plazas, heritage districts in Calle Real and Molo, and historic churches across Jaro, Molo, and Villa Arevalo."],
  ["Hablon Weaving & Gastronomy", "Preserves traditional Hiligaynon textile craftsmanship alongside iconic culinary traditions recognized by UNESCO in 2023."],
  ["Educational Capital", "Home to leading universities, medical schools, and research institutions serving Western Visayas."],
  ["Good Governance & Mobility", "Pioneer in transparent digital procurement, river rehabilitation, green public spaces, and active-transport corridors."]
];

export const CITY_PROFILE = [
  ["Official Classification", "Highly Urbanized City (HUC), Region VI – Western Visayas"],
  ["Charter Day", "August 25, 1937 (Commonwealth Act No. 158)"],
  ["Administrative Districts", "7 Districts: City Proper, Jaro, La Paz, Lapuz, Mandurriao, Molo, and Villa Arevalo"],
  ["Component Barangays", "180 Barangays across 78.34 sq. km. land area"],
  ["Civic Center", "Plaza Libertad, City Proper, Iloilo City 5000"]
];

export const CITY_RECOGNITIONS = [
  ["UNESCO Creative City of Gastronomy (2023)", "First city in the Philippines designated by UNESCO for culinary heritage, traditional recipes, and food culture."],
  ["Bike Capital of the Philippines", "Gold Awardee for Active Transport Infrastructure with protected bikeways spanning the Iloilo River Esplanade and Diversion Road."],
  ["Seal of Good Local Governance (SGLG)", "Recognized by the DILG for financial transparency, disaster preparedness, social protection, and business competitiveness."],
  ["ASEAN Clean Tourist City", "Honored for riverfront urban renewal, heritage preservation, and clean public spaces."]
];

export const EMERGENCY_NUMBERS = [
  {
    group: "Emergencies",
    variant: "alert",
    icon: "emgAlert",
    items: [
      ["CDRRMO (ICER)", "333-1333 / 333-2333 / 335-1554 / 323-4973", "tel:+63333331333"],
      ["Philippine Red Cross – Iloilo", "337-5950", "tel:+63333375950"],
      ["PSTMO", "331-1111 local 503", "tel:+63333311111"]
    ]
  },
  {
    group: "Fire Stations",
    variant: "fire",
    icon: "emgFire",
    items: [
      ["Iloilo City Central Fire Station", "337-3011 / 337-4989", "tel:+63333373011"],
      ["Jaro Fire Station", "329-5700 / 329-3983", "tel:+63333295700"],
      ["La Paz Fire Station", "320-7790 / 323-4022", "tel:+63333207790"],
      ["Molo Fire Station", "320-3932", "tel:+63333203932"],
      ["Mandurriao Fire Station", "321-0779 / 321-1997", "tel:+63333210779"],
      ["ICAC Fire Station", "337-5931", "tel:+63333375931"]
    ]
  },
  {
    group: "Police Stations",
    variant: "police",
    icon: "emgPolice",
    items: [
      ["Iloilo City Police Office (ICPO)", "337-0400 / 168", "tel:+63333370400"],
      ["City Proper Police Station", "323-5717 / 0998-598-6242", "tel:+63333235717"],
      ["Jaro Police Station", "323-6002 / 0998-598-6246", "tel:+63333236002"],
      ["La Paz Police Station", "329-0304 / 0998-598-6244", "tel:+63333290304"],
      ["Molo Police Station", "501-2674 / 0998-598-6248", "tel:+63335012674"],
      ["Mandurriao Police Station", "337-2743 / 0998-598-6250", "tel:+63333372743"]
    ]
  },
  {
    group: "Hospitals",
    variant: "med",
    icon: "emgMed",
    items: [
      ["Iloilo Doctors’ Hospital", "337-7702", "tel:+63333377702"],
      ["St. Paul’s Hospital Iloilo", "337-2740", "tel:+63333372740"],
      ["Western Visayas Medical Center (WVMC)", "321-2841", "tel:+63333212841"],
      ["WVSU Medical Center", "320-2431", "tel:+63333202431"],
      ["Iloilo Mission Hospital", "320-0315", "tel:+63333200315"],
      ["QualiMed Hospital Iloilo", "501-4843", "tel:+63335014843"]
    ]
  },
  {
    group: "Coast Guard Stations",
    variant: "coast",
    icon: "emgCoast",
    items: [
      ["Coast Guard Station Iloilo", "0998-981-8557 / 0949-673-3197", "tel:+639989818557"],
      ["Coast Guard District Western Visayas", "0945-667-5254 / 0931-713-7112", "tel:+639456675254"],
      ["Coast Guard Station Guimaras", "0975-963-0181 / 0931-716-0158", "tel:+639759630181"]
    ]
  }
];

export const PAGE_DIRECTORY = [
  { hash: "#governance", title: "City Governance & Organizational Hierarchy", cat: "Governance", desc: "Executive Office of Mayor Hon. Raisa S. Treñas, Legislative Branch of Vice Mayor Hon. Lady Julie Grace L. Baronda, departments, and oversight boards." },
  { hash: "#departments", title: "Departments and Offices", cat: "Governance", desc: "All 16 Iloilo City departments, heads of office, floors, and citizen service contacts." },
  { hash: "#councilors", title: "City Councilors (Sangguniang Panlungsod)", cat: "Governance", desc: "Roster of elected Iloilo City Councilors and Ex-Officio Barangay & SK Federation leaders." },
  { hash: "#committees", title: "SP Standing Committees", cat: "Governance", desc: "All 24 Sangguniang Panlungsod Standing Committees, Floor Leader, and Assistant Floor Leader." },
  { hash: "#permits", title: "Business Permits and Licensing Portal", cat: "Services", desc: "eLGU-BPLS business permit requirements, renewal steps, BPLD contacts, and offsite payment centers." },
  { hash: "#obo", title: "OBO Downloadable Forms", cat: "Services", desc: "Office of the Building Official (OBO) permit applications and requirement checklists." },
  { hash: "#seal", title: "Philippine Transparency Seal", cat: "Transparency", desc: "DBM National Budget Circular No. 542 and R.A. No. 10155 Section 93 full disclosure compliance." },
  { hash: "#ppp", title: "Public-Private Partnership Projects", cat: "Procurement", desc: "Public Markets, USWAG Condominium, Solid Waste Facility, Bulk Water, and Guimaras Ferry Terminal documents." },
  { hash: "#bac", title: "Bids and Awards Committee (BAC)", cat: "Procurement", desc: "Public bid notices, PR numbers, Goods and Infrastructure procurement opportunities." },
  { hash: "#charter", title: "Citizen’s Charter", cat: "Services", desc: "Service steps, documentary requirements, and processing times under ARTA / R.A. 11032." },
  { hash: "#lgsf", title: "Local Government Support Funds (LGSF)", cat: "Transparency", desc: "Quarterly Fund Utilization Reports (LGSF-FUR) for public accountability." },
  { hash: "#history", title: "History & Profile of Iloilo City", cat: "About Iloilo", desc: "Irong-Irong heritage, 1889 Royal Title, August 25, 1937 Charter Day, profile, vision, and recognitions." },
  { hash: "#contact", title: "Contact Us & Emergency Directory", cat: "Contact", desc: "City Hall Plaza Libertad address, hotline (033) 333-1111, CDRRMO, fire, police, hospitals, and Coast Guard." }
];

export const BULLETINS = [
  "Welcome to the Official Iloilo City Government Website! For inquiries regarding our services, please refer to the Contact Us page.",
  "City Hall Hotline: Call (033) 333-1111 for public service inquiries, business permit assistance, and directory routing.",
  "Online Citizen Services: Apply for Business Permits (eLGU-BPLS) and download Office of the Building Official (OBO) forms anytime.",
  "Public Accountability: Bids and Awards Committee notices (series 378–365), LGSF reports, and PPP documents are open under Transparency."
];

export const NEWS_MEDIA = {
  photos: {
    heading: "Official photo highlights",
    desc: "Browse civic event coverage, community outreach, and public infrastructure milestones from the Iloilo City Public Information Office.",
    tiles: [
      "Dinagyang & Cultural Heritage",
      "Iloilo River Esplanade",
      "Community Health & Outreach",
      "Protected Bike Lanes & Mobility"
    ],
    ctaLabel: "Explore City Profile & Heritage",
    ctaHref: "#history",
    external: false
  },
  videos: {
    heading: "Civic video briefings",
    desc: "Watch official press briefings, Mayor’s civic updates, Sangguniang Panlungsod sessions, and step-by-step eLGU service walkthroughs.",
    tiles: [
      "Mayor’s Weekly Civic Brief",
      "SP Regular Session Highlights",
      "eLGU-BPLS Filing Walkthrough",
      "CDRRMO Preparedness Guide"
    ],
    ctaLabel: "Watch on @iloilocitygov",
    ctaHref: "https://www.facebook.com/iloilocitygov",
    external: true
  },
  live: {
    heading: "Live public broadcasts",
    desc: "Monitor live flag-raising ceremonies, City Council sessions, ICTMO traffic advisories, and real-time Bantay Iloilo City status updates.",
    tiles: [
      "City Hall Flag Ceremony",
      "SP Session Livestream",
      "ICTMO Traffic Advisories",
      "CDRRMO Weather Watch"
    ],
    ctaLabel: "Open Bantay Iloilo City",
    ctaHref: "#bantay",
    external: false
  }
};

export const BANTAY_DATA = {
  status: {
    en: {
      date: "Wednesday, December 2, 2026",
      badge: "Normal",
      heading: "No city-wide advisory in effect",
      summary: "Real-time civic pulse across weather, traffic, utilities, fuel, health, and emergency contacts for Iloilo City."
    },
    hil: {
      date: "Miyerkules, Disyembre 2, 2026",
      badge: "Normal",
      heading: "Wala sang pangkabilugan nga abiso sa syudad",
      summary: "Ang pito ka mga serbisyo sa pagbantay sa panahon, trapiko, kuryente, gatong, ikaayong lawas, kag emerhensya nagaandar sa normal nga kahimtangan."
    }
  },
  channels: [
    {
      icon: "M3 16a5 5 0 015-5 6 6 0 0111 1 4 4 0 010 8H8a5 5 0 01-5-4z",
      href: "#contact",
      en: {
        tab: "Weather & Tide",
        title: "Weather and Tide Monitoring",
        desc: "Real-time temperature, heat index, Iloilo Strait tide levels, and 7-day forecast for Iloilo City.",
        cta: "Contact CDRRMO Weather Desk"
      },
      hil: {
        tab: "Panahon kag Taub",
        title: "Pagbantay sa Panahon kag Taub",
        desc: "Temperatura, heat index, lebel sang taub sa Iloilo Strait, kag 7-ka-adlaw nga pagbana-bana sa panahon.",
        cta: "Kontaka ang CDRRMO Weather Desk"
      }
    },
    {
      icon: "M4 17h16M6 17l1-6h10l1 6M8 11l1-4h6l1 4",
      href: "#contact",
      en: {
        tab: "Traffic",
        title: "Traffic & Road Advisories",
        desc: "Live road conditions, temporary closures, and rerouting advisories from ICTMO across the seven districts.",
        cta: "View Traffic & PSTMO Hotlines"
      },
      hil: {
        tab: "Trapiko",
        title: "Kahimtangan sang Trapiko kag Dalanon",
        desc: "Mga abiso sa kahimtangan sang dalan, pagsira sang dalanon, kag rerouting halin sa ICTMO.",
        cta: "Tan-awa ang mga Hotline sa Trapiko"
      }
    },
    {
      icon: "M13 2L5 14h6l-1 8 8-12h-6z",
      href: "#contact",
      en: {
        tab: "Utilities",
        title: "Water & Power Notices",
        desc: "Scheduled maintenance advisories and service restoration bulletins for Iloilo City barangays.",
        cta: "Report Utility Issues to City Hall"
      },
      hil: {
        tab: "Tubig kag Kuryente",
        title: "Mga Abiso sa Tubig kag Kuryente",
        desc: "Mga iskedyul sang pagkay-o kag pagbalik sang serbisyo sa mga barangay sang Syudad sang Iloilo.",
        cta: "Magreport sa City Hall"
      }
    },
    {
      icon: "M6 20V5h8v15M6 11h8M14 8h3l2 2v7",
      href: "#departments",
      en: {
        tab: "Fuel Prices",
        title: "Fuel Price Monitoring",
        desc: "Weekly retail fuel price guidance and consumer welfare monitoring across local stations in Iloilo City.",
        cta: "View City Offices & Consumer Desk"
      },
      hil: {
        tab: "Presyo sang Gatong",
        title: "Pagbantay sa Presyo sang Gatong",
        desc: "Semanahan nga pagbantay sa presyo sang gasolina kag krudo sa mga estasyon sa Syudad sang Iloilo.",
        cta: "Tan-awa ang mga Opisina sang Syudad"
      }
    },
    {
      icon: "M12 21s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z",
      href: "#contact",
      en: {
        tab: "Health",
        title: "Health & Clinic Advisories",
        desc: "District health center schedules, immunization drives, and public health bulletins across Iloilo City.",
        cta: "View Hospital & Health Hotlines"
      },
      hil: {
        tab: "Ikaayong Lawas",
        title: "Mga Abiso sa Ikaayong Lawas",
        desc: "Mga iskedyul sang district health center, pagbakuna, kag mga programa sa ikaayong lawas sang publiko.",
        cta: "Tan-awa ang mga Ospital kag Hotline"
      }
    },
    {
      icon: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z",
      href: "#contact",
      en: {
        tab: "Emergency",
        title: "24/7 Emergency Hotlines",
        desc: "Direct trunklines for CDRRMO (ICER), Iloilo City Fire Stations, ICPO Police Precincts, Hospitals, and Coast Guard.",
        cta: "Open Full Emergency Directory"
      },
      hil: {
        tab: "Emerhensya",
        title: "24/7 nga mga Hotline sa Emerhensya",
        desc: "Direkta nga mga numero para sa CDRRMO (ICER), Bombero, Pulisya (ICPO), mga Ospital, kag Coast Guard.",
        cta: "Buksi ang Direktoryo sang Emerhensya"
      }
    },
    {
      icon: "M3 15c3-4 6-4 9 0s6 4 9 0M3 19c3-4 6-4 9 0s6 4 9 0M12 3v8",
      href: "#departments",
      en: {
        tab: "Farm & Fishery",
        title: "Agri-Fishery & Market Pulse",
        desc: "Public market price bulletins, coastal weather advisories, and livelihood support for farmers and fisherfolk.",
        cta: "Connect with City Agriculture & Markets"
      },
      hil: {
        tab: "Panguma kag Pangisda",
        title: "Impormasyon sa Mangunguma kag Mangingisda",
        desc: "Mga presyo sa merkado publiko, paandam sa panahon sa baybayon, kag suporta sa palangabuhian.",
        cta: "Kontaka ang Opisina sang Syudad"
      }
    }
  ]
};
