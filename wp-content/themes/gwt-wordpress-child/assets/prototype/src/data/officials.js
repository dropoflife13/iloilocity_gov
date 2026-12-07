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
    building: "legislative",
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
  },
  {
    id: "office-of-the-city-assessor",
    name: "Office of the City Assessor",
    role: "Assessment Department",
    head: "City Assessor’s Office",
    location: "Iloilo City Hall",
    category: "Finance",
    badge: "assets/offices/city-assessor.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Real property appraisal, tax declarations, cadastral mapping, and assessment records across all seven city districts."
  },
  {
    id: "business-permits-and-licensing-division",
    name: "Business Permits and Licensing Division (BPLD)",
    role: "Licensing Division",
    head: "Iloilo City Business Center",
    location: "Ground Floor, Iloilo City Hall",
    category: "Finance",
    badge: "assets/offices/bpld.jpg",
    phone: "0909 760 7108",
    telHref: "tel:+639097607108",
    description:
      "Business registration, annual permit renewals, eLGU-BPLS online processing, and regulatory compliance for enterprises."
  },
  {
    id: "city-environment-and-natural-resources-office",
    name: "City Environment and Natural Resources Office (City ENRO)",
    role: "Environment Department",
    head: "City ENRO",
    location: "Iloilo City Hall",
    category: "Infrastructure",
    badge: "assets/offices/city-enro.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Solid waste management, river and coastal protection, environmental clearances, and climate resilience initiatives."
  },
  {
    id: "traffic-and-transportation-management-office",
    name: "Traffic and Transportation Management Office (TTMO)",
    role: "Traffic Management",
    head: "Iloilo City TTMO",
    location: "Iloilo City",
    category: "Public Safety",
    badge: "assets/offices/ttmo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Traffic engineering, road discipline enforcement, transport route management, and active-mobility safety."
  },
  {
    id: "city-tourism-and-development-office",
    name: "City Tourism and Development Office",
    role: "Tourism Department",
    head: "Iloilo City Tourism Office",
    location: "Iloilo City Hall",
    category: "Executive",
    badge: "assets/offices/city-tourism.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Heritage tourism promotion, Dinagyang Festival coordination, gastronomy initiatives, and visitor information services."
  },
  {
    id: "office-of-the-city-population-officer",
    name: "Office of the City Population Officer",
    role: "Population Office",
    head: "City Population Office",
    location: "Iloilo City Hall",
    category: "Social & Health",
    badge: "assets/offices/city-population.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Population data management, responsible parenthood counseling, family welfare programs, and demographic planning."
  },
  {
    id: "city-general-services-office",
    name: "City General Services Office (CGSO)",
    role: "General Services Department",
    head: "City General Services Office",
    location: "Iloilo City Hall",
    category: "Infrastructure",
    badge: "assets/offices/cgso.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "City Hall logistics, municipal supplies custody, fleet support, and public property maintenance."
  },
  {
    id: "office-of-the-city-civil-registry",
    name: "Office of the City Civil Registry",
    role: "Civil Registry Department",
    head: "City Civil Registrar",
    location: "Iloilo City Hall",
    category: "Executive",
    badge: "assets/offices/city-civil-registry.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Registration and certification of birth, marriage, and death records along with civil registry corrections."
  },
  {
    id: "public-order-and-safety-management-office",
    name: "Public Order and Safety Management Office (POSMO)",
    role: "Public Safety Department",
    head: "Iloilo City POSMO",
    location: "Iloilo City Hall",
    category: "Public Safety",
    badge: "assets/offices/posmo.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Citywide peace and order operations, ordinance enforcement, public market security, and crowd safety management."
  },
  {
    id: "iloilo-city-local-housing-office",
    name: "Iloilo City Local Housing Office (ICLHO)",
    role: "Housing Department",
    head: "Local Housing Office",
    location: "Iloilo City Hall",
    category: "Social & Health",
    badge: "assets/offices/iclho.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Socialized housing programs, resettlement site management, urban poor shelter assistance, and homeownership support."
  },
  {
    id: "data-assessment-and-system-management-office",
    name: "Data Assessment and System Management Office (DASMO)",
    role: "Data & Systems Office",
    head: "Iloilo City DASMO",
    location: "Iloilo City Hall",
    category: "Executive",
    badge: "assets/offices/dasmo.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Municipal data analytics, digital systems architecture, information security, and e-governance modernization."
  },
  {
    id: "atipan-center",
    name: "Atipan Center",
    role: "Citizen Care Center",
    head: "Iloilo City Government",
    location: "Iloilo City",
    category: "Social & Health",
    badge: "assets/offices/atipan-center.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Integrated citizen care hub providing health referrals, educational aid, senior and PWD assistance, and social services."
  },
  {
    id: "city-planning-and-development-office",
    name: "City Planning and Development Office (CPDO)",
    role: "Planning & Zoning Department",
    head: "City Planning & Development Coordinator",
    location: "Iloilo City Hall",
    category: "Infrastructure",
    badge: "assets/offices/cpdo-zoning.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Comprehensive land use planning, zoning clearances, urban development blueprints, and socioeconomic investment tracking."
  },
  {
    id: "dilg-iloilo-city",
    name: "Department of the Interior and Local Government (DILG) – Iloilo City",
    role: "National Partner Agency",
    head: "DILG Iloilo City Field Office",
    location: "Iloilo City",
    category: "Executive",
    badge: "assets/offices/dilg.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Local governance oversight, Seal of Good Local Governance compliance, barangay capacity building, and policy coordination."
  },
  {
    id: "office-of-the-building-official",
    name: "Office of the Building Official (OBO)",
    role: "Department Head",
    head: "Engr. Mavi J. Gustilo",
    location: "Ground Floor, Legislative Building",
    category: "Infrastructure",
    building: "legislative",
    badge: "assets/offices/obo.jpg",
    phone: "0966-987-1104",
    telHref: "tel:+639669871104",
    description:
      "Building permits, occupancy certificates, structural safety inspections, and National Building Code enforcement."
  },
  {
    id: "liga-ng-mga-barangay",
    name: "Iloilo City Liga ng mga Barangay",
    role: "Department Head",
    head: "Hon. Irene Ong",
    location: "2nd Floor, Legislative Building",
    category: "Executive",
    building: "legislative",
    badge: "assets/offices/liga-ng-mga-barangay.png",
    phone: "(033) 320-9857",
    telHref: "tel:+63333209857",
    description:
      "Coordination of all 180 barangays in Iloilo City, grassroots legislative representation, and community governance support."
  },
  {
    id: "office-of-the-city-agriculturist",
    name: "Office of the City Agriculturist",
    role: "Agriculture & Fisheries Department",
    head: "City Agriculturist’s Office",
    location: "Legislative Building, Iloilo City Hall",
    category: "Social & Health",
    building: "legislative",
    badge: "assets/offices/city-agriculturist.png",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Urban agriculture, coastal fisheries management, food security programs, and technical assistance for farmers and fisherfolk."
  },
  {
    id: "city-council-acap-office",
    name: "City Council – Acap Office",
    role: "City Councilor",
    head: "Hon. Lyndon Acap",
    location: "2nd Floor, Legislative Building",
    category: "Executive",
    building: "legislative",
    badge: "assets/offices/city-council.jpg",
    phone: "(033) 320-7512",
    telHref: "tel:+63333207512",
    description:
      "Sangguniang Panlungsod legislative office serving citizens of Iloilo City."
  },
  {
    id: "city-council-duron-office",
    name: "City Council – Duron Office",
    role: "City Councilor · Assistant Floor Leader",
    head: "Hon. Romel D. Duron",
    location: "Legislative Building",
    category: "Executive",
    building: "legislative",
    badge: "assets/offices/city-council.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Sangguniang Panlungsod legislative office and Assistant Floor Leader desk."
  },
  {
    id: "office-of-the-sangguniang-kabataan",
    name: "Office of the Sangguniang Kabataan",
    role: "SK Federation President",
    head: "Hon. Jelma Crystel Implica",
    location: "Legislative Building",
    category: "Social & Health",
    building: "legislative",
    badge: "assets/offices/city-council.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Youth legislative representation and Sangguniang Kabataan Federation coordination across Iloilo City."
  },
  {
    id: "city-council-malabor-office",
    name: "City Council – Malabor Office",
    role: "City Councilor",
    head: "Hon. Mandrie Malabor",
    location: "Legislative Building",
    category: "Executive",
    building: "legislative",
    badge: "assets/offices/city-council.jpg",
    phone: "(033) 333-1111",
    telHref: "tel:+63333331111",
    description:
      "Sangguniang Panlungsod legislative office serving citizens of Iloilo City."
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
