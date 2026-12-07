/**
 * Verified Iloilo City leadership, departments (16), councilors (14),
 * and Sangguniang Panlungsod standing committees (24).
 */

export const LEADERSHIP = {
  mayor: {
    slug: "mayor-raisa-trenas",
    name: "Hon. Raisa S. Treñas",
    title: "City Mayor of Iloilo",
    branch: "Executive Branch",
    photo: "assets/officials/mayor-raisa-trenas.jpg",
    office: "Office of the City Mayor · 7th Floor, Iloilo City Hall, Plaza Libertad",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    mandate:
      "Chief Executive of the City Government of Iloilo. Directs all 16 executive departments and divisions, executes local ordinances, administers the annual city budget, and leads citizen-centered urban resilience and public service delivery.",
    clusters: [
      "Executive & City Administration",
      "Finance & Procurement Oversight",
      "Social, Youth & Health Welfare",
      "Public Safety & Civic Infrastructure"
    ]
  },
  viceMayor: {
    slug: "vice-mayor-lady-julie-grace-baronda",
    name: "Hon. Lady Julie Grace L. Baronda",
    title: "City Vice Mayor of Iloilo",
    branch: "Legislative Branch",
    office: "Office of the Vice Mayor · 6th Floor, Legislative Building, Iloilo City Hall",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    mandate:
      "Presiding Officer of the Sangguniang Panlungsod. Guides local ordinance enactment, budget and appropriations review, and legislative oversight across 24 Standing Committees with 12 elected Councilors and 2 Ex-Officio sector presidents."
  },
  floorLeader: "Hon. Rex Marcus B. Sarabia",
  assistantFloorLeader: "Hon. Romel D. Duron",
  term: "2025–2028"
};

export const DEPARTMENTS = [
  {
    id: "office-of-the-city-mayor",
    name: "Office of the City Mayor",
    role: "City Mayor",
    head: "Hon. Raisa S. Treñas",
    location: "7th Floor, Iloilo City Hall",
    category: "Executive",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Chief executive leadership, city-wide policy direction, inter-agency coordination, and executive oversight."
  },
  {
    id: "office-of-the-vice-mayor",
    name: "Office of the Vice Mayor / Sangguniang Panlungsod",
    role: "City Vice Mayor",
    head: "Hon. Lady Julie Grace L. Baronda",
    location: "6th Floor, Legislative Building",
    category: "Executive",
    badge: "assets/offices/city-council.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Presiding office of the Sangguniang Panlungsod, legislative agenda coordination, and council secretariat support."
  },
  {
    id: "office-of-the-city-administrator",
    name: "Office of the City Administrator",
    role: "Department Head",
    head: "Mr. Melchor U. Tan",
    location: "7th Floor, Iloilo City Hall",
    category: "Executive",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "General city administration, operational coordination across departments, and implementation of executive directives."
  },
  {
    id: "office-of-the-city-mayor-executive-assistant",
    name: "Office of the City Mayor – Executive Assistant",
    role: "Executive Support",
    head: "Office of the City Mayor",
    location: "7th Floor, City Hall Main Building",
    category: "Executive",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Executive scheduling, intergovernmental liaison, special civic initiatives, and citizen correspondence handling."
  },
  {
    id: "office-of-the-city-mayor-administrative-division",
    name: "Office of the City Mayor – Administrative Division",
    role: "Department Head",
    head: "Rain Vincent J. Dayot",
    location: "7th Floor, City Hall Main Building",
    category: "Executive",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Internal administrative services, records workflow, personnel coordination, and City Hall operations support."
  },
  {
    id: "public-information-office",
    name: "Public Information Office",
    role: "Department Head",
    head: "Ms. Ma. Luoy M. Sinay",
    location: "5th Floor, Iloilo City Hall",
    category: "Executive",
    badge: "assets/offices/pio.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Official civic bulletins, public advisories, media relations, and transparent city government communications."
  },
  {
    id: "property-plant-and-equipment-office",
    name: "Property, Plant and Equipment Office",
    role: "Department Head",
    head: "Leslie J. Nacionales",
    location: "City Hall Main Building",
    category: "Infrastructure",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Inventory, custodianship, maintenance, and asset lifecycle tracking for city-owned facilities and equipment."
  },
  {
    id: "city-library",
    name: "City Library",
    role: "Department Head",
    head: "Marion V. Aguirre",
    location: "Iloilo City",
    category: "Social & Health",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Public reading rooms, digital literacy resources, archival collections, and community learning programs."
  },
  {
    id: "sports-development-division",
    name: "Sports Development Division",
    role: "Department Head",
    head: "Mr. Rudiver R. Jungco, Sr.",
    location: "5th Floor, Iloilo City Hall",
    category: "Social & Health",
    badge: "assets/offices/sports-development.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Grassroots athletics, Iloilo City Sports Academy clinics, city tournaments, and public sports facility programming."
  },
  {
    id: "youth-development-division",
    name: "Youth Development Division",
    role: "Department Head",
    head: "Ms. Jeorah P. Malones",
    location: "6th Floor, Iloilo City Hall",
    category: "Social & Health",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Youth leadership formation, Sangguniang Kabataan coordination, scholarships, and civic engagement programs."
  },
  {
    id: "community-development-division",
    name: "Community Development Division (Barangay Secretariat)",
    role: "Department Head",
    head: "Ms. Consuelo Rico-Geduspan",
    location: "5th Floor, Iloilo City Hall",
    category: "Social & Health",
    badge: "assets/offices/community-development.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Barangay Secretariat coordination, grassroots organizing, livelihood support, and community resilience across all 7 districts."
  },
  {
    id: "greening-and-beautification-division",
    name: "Greening and Beautification Division",
    role: "Division Office",
    head: "Iloilo City Government",
    location: "Iloilo City Hall",
    category: "Infrastructure",
    badge: "assets/offices/greening-beautification.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Urban forestry, public plazas landscaping, river esplanade greenery, and citywide civic beautification programs."
  },
  {
    id: "personnel-information-payroll-system-management",
    name: "Personnel Information & Payroll System Management Office",
    role: "Division Office",
    head: "PIPSM Office",
    location: "Iloilo City Hall",
    category: "Executive",
    badge: "assets/offices/pipsm.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Human resource information systems, municipal payroll operations, and personnel records management."
  },
  {
    id: "infra-and-facility-conservation-office",
    name: "Infra and Facility Conservation Office",
    role: "Division Office",
    head: "Iloilo City Government",
    location: "Iloilo City Hall",
    category: "Infrastructure",
    badge: "assets/offices/infra-facility-conservation.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Upkeep, preventive maintenance, and conservation of city public buildings, streetlighting, and civic infrastructure."
  },
  {
    id: "senior-citizens-affairs-office",
    name: "Senior Citizens’ Affairs Office",
    role: "Department Head",
    head: "Eleanor P. Gregorio",
    location: "Ground Floor, City Hall Main Building",
    category: "Social & Health",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Senior citizen ID issuance, social pension assistance, wellness activities, and elder welfare advocacy."
  },
  {
    id: "persons-with-disabilities-affairs-office",
    name: "Persons with Disabilities Affairs Office",
    role: "Department Head",
    head: "Eleanor P. Gregorio",
    location: "Ground Floor, City Hall Main Building",
    category: "Social & Health",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "PWD ID registration, accessibility advocacy, inclusive livelihood referrals, and assistive support services."
  },
  {
    id: "procurement-management-services-division",
    name: "Procurement Management Services Division",
    role: "Procurement Unit",
    head: "City Procurement Services",
    location: "City Hall Main Building",
    category: "Finance",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Procurement planning, bid documentation coordination, and compliance support for the Bids and Awards Committee."
  },
  {
    id: "public-employment-services-office",
    name: "Public Employment Services Office",
    role: "Department Head",
    head: "Gabriel Felix M. Umadhay",
    location: "6th Floor, City Hall Main Building",
    category: "Finance",
    badge: "assets/offices/city-of-iloilo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Job matching, career fairs, skills training referrals, and local employment facilitation for Ilonggo jobseekers."
  },
  {
    id: "boarding-house-commission",
    name: "Boarding House Commission",
    role: "Department Head",
    head: "Mr. Rammy J. Quintibano",
    location: "Iloilo City",
    category: "Public Safety",
    badge: "assets/offices/boarding-house-commission.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Inspection, safety compliance, and regulatory standards for student dormitories and boarding houses across Iloilo City."
  },
  {
    id: "task-force-on-moral-and-values-formation",
    name: "Task Force on Moral and Values Formation (TFMVF)",
    role: "Special Office",
    head: "City of Iloilo",
    location: "Iloilo City Hall",
    category: "Social & Health",
    badge: "assets/offices/tfmvf.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Community values formation, family welfare education, and civic character-building partnerships across barangays."
  },
  {
    id: "uswag-scholarship-office",
    name: "USWAG Scholarship Program",
    role: "Scholarship Office",
    head: "Iloilo City Government",
    location: "Iloilo City Hall",
    category: "Social & Health",
    badge: "assets/offices/uswag-scholarship.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "City educational grants, college scholarship screening, and academic support for deserving Ilonggo students."
  },
  {
    id: "iloilo-city-health-office",
    name: "Iloilo City Health Office (CHO)",
    role: "City Health Department",
    head: "City Health Office",
    location: "Iloilo City Hall",
    category: "Social & Health",
    badge: "assets/offices/city-health-office.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Primary healthcare, environmental health and sanitation inspections, district health centers, and public immunization."
  },
  {
    id: "city-social-welfare-and-development-office",
    name: "City Social Welfare and Development Office (CSWDO)",
    role: "Social Welfare Department",
    head: "CSWDO Iloilo City",
    location: "Iloilo City Hall",
    category: "Social & Health",
    badge: "assets/offices/cswdo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Crisis intervention, family and child protection, social assistance, and disaster relief coordination for Ilonggo families."
  },
  {
    id: "office-of-the-city-treasurer",
    name: "Office of the City Treasurer",
    role: "City Treasury Department",
    head: "City Treasurer’s Office",
    location: "Ground Floor, Iloilo City Hall",
    category: "Finance",
    badge: "assets/offices/city-treasurer.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Local tax collection, real property and business tax assessment payments, revenue custody, and offsite payment centers."
  }
];

export const DEPT_CATEGORIES = [
  "All",
  "Executive",
  "Finance",
  "Infrastructure",
  "Social & Health",
  "Public Safety"
];

export const COUNCILORS = [
  {
    slug: "sedfrey-cabaluna",
    name: "Hon. Sedfrey Cabaluna",
    shortName: "Sedfrey Cabaluna",
    role: "City Councilor",
    type: "elected",
    leadership: "",
    photo: "assets/officials/sedfrey-cabaluna.jpg",
    committees: "Member, 2025–2028 SP Standing Committees",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "jose-maria-miguel-trenas",
    name: "Hon. Jose Maria Miguel Treñas",
    shortName: "Jose Maria Miguel Treñas",
    role: "City Councilor",
    type: "elected",
    leadership: "",
    photo: "assets/officials/jose-maria-miguel-trenas.jpg",
    committees: "Member, 2025–2028 SP Standing Committees",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "rex-marcus-sarabia",
    name: "Hon. Rex Marcus B. Sarabia",
    shortName: "Rex Marcus Sarabia",
    role: "City Councilor",
    type: "elected",
    leadership: "Floor Leader",
    photo: "assets/officials/rex-marcus-sarabia.jpg",
    committees: "Floor Leader · 2025–2028 Sangguniang Panlungsod",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "alan-zaldivar",
    name: "Hon. Alan Zaldivar",
    shortName: "Alan Zaldivar",
    role: "City Councilor",
    type: "elected",
    leadership: "",
    photo: "assets/officials/alan-zaldivar.jpg",
    committees: "Member, 2025–2028 SP Standing Committees",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "lyndon-acap",
    name: "Hon. Lyndon Acap",
    shortName: "Lyndon Acap",
    role: "City Councilor",
    type: "elected",
    leadership: "",
    photo: "assets/officials/lyndon-acap.jpg",
    committees: "Member, 2025–2028 SP Standing Committees",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "nene-dela-llana",
    name: "Hon. Nene Dela Llana",
    shortName: "Nene Dela Llana",
    role: "City Councilor",
    type: "elected",
    leadership: "",
    photo: "assets/officials/nene-dela-llana.jpg",
    committees: "Member, 2025–2028 SP Standing Committees",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "mandrie-malabor",
    name: "Hon. Mandrie Malabor",
    shortName: "Mandrie Malabor",
    role: "City Councilor",
    type: "elected",
    leadership: "",
    photo: "assets/officials/mandrie-malabor.jpg",
    committees: "Member, 2025–2028 SP Standing Committees",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "frances-grace-parcon-torres",
    name: "Hon. Atty. Frances Grace Parcon-Torres",
    shortName: "Atty. Frances Grace Parcon-Torres",
    role: "City Councilor",
    type: "elected",
    leadership: "",
    photo: "assets/officials/frances-grace-parcon-torres.jpg",
    committees: "Member, 2025–2028 SP Standing Committees",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "romel-duron",
    name: "Hon. Romel D. Duron",
    shortName: "Romel Duron",
    role: "City Councilor",
    type: "elected",
    leadership: "Assistant Floor Leader",
    photo: "assets/officials/romel-duron.jpg",
    committees: "Assistant Floor Leader · 2025–2028 Sangguniang Panlungsod",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "johnny-young",
    name: "Hon. Johnny Young",
    shortName: "Johnny Young",
    role: "City Councilor",
    type: "elected",
    leadership: "",
    photo: "assets/officials/johnny-young.jpg",
    committees: "Member, 2025–2028 SP Standing Committees",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "rudolph-jeffrey-ganzon",
    name: "Hon. Rudolph Jeffrey O. Ganzon",
    shortName: "Rudolph Jeffrey O. Ganzon",
    role: "City Councilor",
    type: "elected",
    leadership: "",
    photo: "assets/officials/rudolph-jeffrey-ganzon.jpg",
    committees: "Member, 2025–2028 SP Standing Committees",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "sheen-marie-mabilog",
    name: "Hon. Sheen Marie Mabilog",
    shortName: "Sheen Marie Mabilog",
    role: "City Councilor",
    type: "elected",
    leadership: "",
    photo: "assets/officials/sheen-marie-mabilog.jpg",
    committees: "Member, 2025–2028 SP Standing Committees",
    office: "Legislative Building, Iloilo City Hall"
  },
  {
    slug: "irene-ong",
    name: "Hon. Irene Ong",
    shortName: "Irene Ong",
    role: "Liga ng mga Barangay President",
    type: "ex-officio",
    leadership: "Ex-Officio Member",
    photo: "assets/officials/irene-ong.jpg",
    committees: "Barangay Sector Representative · SP Standing Committees",
    office: "Liga ng mga Barangay Office, Iloilo City"
  },
  {
    slug: "jelma-crystel-implica",
    name: "Hon. Jelma Crystel Implica",
    shortName: "Jelma Crystel Implica",
    role: "Sangguniang Kabataan Federation President",
    type: "ex-officio",
    leadership: "Ex-Officio Member",
    photo: "assets/officials/jelma-crystel-implica.jpg",
    committees: "Youth Sector Representative · SP Standing Committees",
    office: "SK Federation Office, Iloilo City"
  }
];

export const COMMITTEES = [
  "Rules, Ordinances, Resolutions and Style; Justice and Legal Affairs",
  "Good Government and Public Accountability (Blue Ribbon Committee)",
  "Appropriations",
  "Agriculture, Fisheries, Aquatic and Natural Resources",
  "Women and Family Relations",
  "Ways and Means",
  "Barangay Affairs and Community Development",
  "Veterans, Retirees, Elderly and Disabled Person",
  "Games, Amusement and Professional Sports",
  "Engineering, Construction and Public Works",
  "Disaster Relief and Disaster Management",
  "Animal Welfare",
  "Police, Fire, Penology, Public Safety, Order and Security, Dangerous Drugs and Rehab",
  "Transportation",
  "Communication and Public Information",
  "Health, Sanitation and Hospital Services",
  "Cooperatives and Livelihood",
  "Labor, Employment, Manpower Development and Placement",
  "Information Technology and Computerization",
  "Social Services",
  "Energy and Public Utilities",
  "Public Services, Environmental Protection and Ecology",
  "Markets and Slaughterhouse",
  "Urban Poor, Human Rights and Minority Groups"
].map((name, idx) => ({
  number: idx + 1,
  name,
  scope: "Standing Committee · Sangguniang Panlungsod (2025–2028)"
}));

/**
 * Look up a Mayor, Vice Mayor, or Sangguniang Panlungsod official by URL slug.
 * @param {string} slug
 * @returns {object|null}
 */
export function findOfficialBySlug(slug) {
  const target = String(slug || "").trim().toLowerCase();
  if (!target) return null;

  if (LEADERSHIP.mayor && LEADERSHIP.mayor.slug === target) {
    return {
      kind: "mayor",
      slug: LEADERSHIP.mayor.slug,
      name: LEADERSHIP.mayor.name,
      role: LEADERSHIP.mayor.title,
      eyebrow: LEADERSHIP.mayor.branch,
      leadership: "Chief Executive",
      photo: LEADERSHIP.mayor.photo || "",
      office: LEADERSHIP.mayor.office,
      phone: LEADERSHIP.mayor.phone,
      telHref: LEADERSHIP.mayor.telHref,
      mandate: LEADERSHIP.mayor.mandate,
      clusters: LEADERSHIP.mayor.clusters || [],
      committees: "Executive Oversight over 16 City Hall Departments & Divisions"
    };
  }

  if (LEADERSHIP.viceMayor && LEADERSHIP.viceMayor.slug === target) {
    return {
      kind: "viceMayor",
      slug: LEADERSHIP.viceMayor.slug,
      name: LEADERSHIP.viceMayor.name,
      role: LEADERSHIP.viceMayor.title,
      eyebrow: LEADERSHIP.viceMayor.branch,
      leadership: "Presiding Officer",
      photo: LEADERSHIP.viceMayor.photo || "",
      office: LEADERSHIP.viceMayor.office,
      phone: LEADERSHIP.viceMayor.phone,
      telHref: LEADERSHIP.viceMayor.telHref,
      mandate: LEADERSHIP.viceMayor.mandate,
      clusters: [],
      committees:
        "Presiding Officer across all 24 Standing Committees · Floor Leader: " +
        LEADERSHIP.floorLeader +
        " · Assistant Floor Leader: " +
        LEADERSHIP.assistantFloorLeader
    };
  }

  for (const c of COUNCILORS) {
    if (c.slug === target) {
      return {
        kind: c.type === "ex-officio" ? "ex-officio" : "councilor",
        slug: c.slug,
        name: c.name,
        role: c.role,
        eyebrow:
          c.type === "ex-officio"
            ? "Ex-Officio Sangguniang Panlungsod Member"
            : "Sangguniang Panlungsod Member",
        leadership: c.leadership || "",
        photo: c.photo || "",
        office: c.office,
        phone: "(033) 333-1111",
        telHref: "tel:+63333331111",
        mandate:
          c.type === "ex-officio"
            ? `Represents the ${c.role} constituency in the Sangguniang Panlungsod, advancing ordinances, resolutions, and sector programs for Iloilo City.`
            : "Elected member of the Sangguniang Panlungsod enacting city ordinances, reviewing the annual budget, and exercising legislative oversight for Iloilo City.",
        clusters: [],
        committees: c.committees
      };
    }
  }

  return null;
}
