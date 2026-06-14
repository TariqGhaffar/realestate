export type PropertyType = "Apartment" | "Villa" | "House" | "Commercial";

export interface Property {
  id: string;
  title: string;
  price: number;
  priceLabel: string;
  location: string;
  city: string;
  state: string;
  beds: number;
  baths: number;
  sqft: number;
  type: PropertyType;
  images: string[];
  description: string;
  amenities: string[];
  lat: number;
  lng: number;
  featured: boolean;
  yearBuilt: number;
  agent: {
    name: string;
    phone: string;
    email: string;
    avatar: string;
  };
}

export const properties: Property[] = [
  {
    id: "prop-001",
    title: "The Meridian Penthouse",
    price: 4200000,
    priceLabel: "$4,200,000",
    location: "Downtown Manhattan, NY",
    city: "New York",
    state: "NY",
    beds: 4,
    baths: 3,
    sqft: 3800,
    type: "Apartment",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&q=80",
    ],
    description:
      "An architectural masterpiece perched atop one of Manhattan's most coveted buildings. Floor-to-ceiling windows frame breathtaking city views, while the chef's kitchen and spa-inspired bathrooms define a new standard of luxury urban living.",
    amenities: ["Rooftop Terrace", "Concierge", "Private Gym", "Spa", "Valet Parking", "Smart Home", "Wine Cellar", "Private Elevator"],
    lat: 40.7128,
    lng: -74.006,
    featured: true,
    yearBuilt: 2021,
    agent: {
      name: "Sophia Hartwell",
      phone: "(212) 555-0101",
      email: "sophia@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    },
  },
  {
    id: "prop-002",
    title: "Oceanfront Villa Azure",
    price: 7800000,
    priceLabel: "$7,800,000",
    location: "Malibu, CA",
    city: "Malibu",
    state: "CA",
    beds: 6,
    baths: 5,
    sqft: 6200,
    type: "Villa",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
    ],
    description:
      "Where the Pacific meets perfection. This oceanfront masterpiece sits directly on the sand with 180-degree unobstructed water views. The great room opens to a wraparound terrace, infinity pool, and private beach access.",
    amenities: ["Infinity Pool", "Private Beach", "Home Theater", "4-Car Garage", "Guest House", "Outdoor Kitchen", "Fire Pit", "Boat Dock"],
    lat: 34.0259,
    lng: -118.7798,
    featured: true,
    yearBuilt: 2019,
    agent: {
      name: "Marcus Rivera",
      phone: "(310) 555-0188",
      email: "marcus@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    },
  },
  {
    id: "prop-003",
    title: "The Ashford Estate",
    price: 3100000,
    priceLabel: "$3,100,000",
    location: "Beverly Hills, CA",
    city: "Beverly Hills",
    state: "CA",
    beds: 5,
    baths: 4,
    sqft: 4900,
    type: "House",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    ],
    description:
      "A stunning traditional estate on one of Beverly Hills' most prestigious streets. Soaring ceilings, wide-plank hardwood floors, and a seamless indoor-outdoor flow create a home that is as livable as it is impressive.",
    amenities: ["Pool & Spa", "Tennis Court", "Formal Gardens", "Chef's Kitchen", "Home Office", "3-Car Garage", "Sauna", "Outdoor Pavilion"],
    lat: 34.0736,
    lng: -118.4004,
    featured: true,
    yearBuilt: 2015,
    agent: {
      name: "Sophia Hartwell",
      phone: "(212) 555-0101",
      email: "sophia@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    },
  },
  {
    id: "prop-004",
    title: "SoHo Loft No. 7",
    price: 2450000,
    priceLabel: "$2,450,000",
    location: "SoHo, New York, NY",
    city: "New York",
    state: "NY",
    beds: 2,
    baths: 2,
    sqft: 2100,
    type: "Apartment",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80",
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=1200&q=80",
    ],
    description:
      "A sun-drenched SoHo loft defined by exposed brick, cast-iron columns, and 12-foot ceilings. The open plan layout is a canvas for creative living in the heart of New York's most iconic neighborhood.",
    amenities: ["Exposed Brick", "Cast-Iron Details", "Roof Access", "Doorman", "Private Storage", "Bike Room"],
    lat: 40.7233,
    lng: -74.0018,
    featured: true,
    yearBuilt: 1920,
    agent: {
      name: "Aisha Johnson",
      phone: "(212) 555-0247",
      email: "aisha@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    },
  },
  {
    id: "prop-005",
    title: "Crystal Heights Modern",
    price: 1890000,
    priceLabel: "$1,890,000",
    location: "Scottsdale, AZ",
    city: "Scottsdale",
    state: "AZ",
    beds: 4,
    baths: 3,
    sqft: 3500,
    type: "House",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
    ],
    description:
      "Desert modernism at its finest. Clean lines meet warm materials in this architect-designed home set against the backdrop of Scottsdale's McDowell Mountains. The zero-edge pool perfectly frames sunset views.",
    amenities: ["Zero-Edge Pool", "Mountain Views", "Solar Panels", "Smart Home", "Outdoor Kitchen", "Covered Patio", "2-Car Garage"],
    lat: 33.4942,
    lng: -111.9261,
    featured: true,
    yearBuilt: 2020,
    agent: {
      name: "Marcus Rivera",
      phone: "(310) 555-0188",
      email: "marcus@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    },
  },
  {
    id: "prop-006",
    title: "The Commerce Tower Suite",
    price: 5500000,
    priceLabel: "$5,500,000",
    location: "River North, Chicago, IL",
    city: "Chicago",
    state: "IL",
    beds: 3,
    baths: 3,
    sqft: 4200,
    type: "Commercial",
    images: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=80",
    ],
    description:
      "A prime River North commercial space occupying the 24th and 25th floors with uninterrupted skyline views. Ideal for a flagship office or creative studio seeking a landmark Chicago address.",
    amenities: ["Panoramic Views", "Conference Rooms", "Private Terrace", "24/7 Security", "Fiber Internet", "Bike Storage", "Concierge"],
    lat: 41.8929,
    lng: -87.6328,
    featured: true,
    yearBuilt: 2018,
    agent: {
      name: "Aisha Johnson",
      phone: "(212) 555-0247",
      email: "aisha@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    },
  },
  {
    id: "prop-007",
    title: "Hamptons Shore House",
    price: 6900000,
    priceLabel: "$6,900,000",
    location: "East Hampton, NY",
    city: "East Hampton",
    state: "NY",
    beds: 7,
    baths: 6,
    sqft: 7500,
    type: "Villa",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
    ],
    description:
      "Classic Hamptons shingle-style architecture with all the modern amenities expected of a world-class estate. Set on 2.5 acres with a heated gunite pool, mature hedgerows, and just moments from the ocean.",
    amenities: ["Heated Pool", "Poolhouse", "Tennis Court", "Guest Cottage", "Chef's Kitchen", "Outdoor Shower", "Fire Pit", "3-Car Garage"],
    lat: 40.9626,
    lng: -72.1849,
    featured: false,
    yearBuilt: 2017,
    agent: {
      name: "Sophia Hartwell",
      phone: "(212) 555-0101",
      email: "sophia@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    },
  },
  {
    id: "prop-008",
    title: "Pacific Heights Residence",
    price: 4750000,
    priceLabel: "$4,750,000",
    location: "Pacific Heights, San Francisco, CA",
    city: "San Francisco",
    state: "CA",
    beds: 5,
    baths: 4,
    sqft: 4100,
    type: "House",
    images: [
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?w=1200&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=1200&q=80",
      "https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=1200&q=80",
    ],
    description:
      "A fully renovated Edwardian with Golden Gate views, blending 1906 architectural character — ornate millwork, bay windows — with a sleek, contemporary interior by a celebrated local designer.",
    amenities: ["Bay Views", "Period Details", "Wine Room", "Media Room", "Landscaped Garden", "2-Car Garage", "Solar Panels"],
    lat: 37.7925,
    lng: -122.4382,
    featured: false,
    yearBuilt: 1906,
    agent: {
      name: "Marcus Rivera",
      phone: "(310) 555-0188",
      email: "marcus@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    },
  },
  {
    id: "prop-009",
    title: "Brickell Bay Residences",
    price: 1250000,
    priceLabel: "$1,250,000",
    location: "Brickell, Miami, FL",
    city: "Miami",
    state: "FL",
    beds: 2,
    baths: 2,
    sqft: 1600,
    type: "Apartment",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80",
      "https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=1200&q=80",
    ],
    description:
      "Contemporary Brickell living with sweeping Biscayne Bay views. This residence features an open kitchen with Italian cabinetry, a wrap-around terrace, and access to resort-style building amenities.",
    amenities: ["Bay Views", "Resort Pool", "Fitness Center", "Concierge", "Valet Parking", "Pet Friendly", "Spa"],
    lat: 25.7617,
    lng: -80.1918,
    featured: false,
    yearBuilt: 2022,
    agent: {
      name: "Aisha Johnson",
      phone: "(212) 555-0247",
      email: "aisha@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    },
  },
  {
    id: "prop-010",
    title: "Lakefront Retreat",
    price: 2200000,
    priceLabel: "$2,200,000",
    location: "Lake Geneva, WI",
    city: "Lake Geneva",
    state: "WI",
    beds: 5,
    baths: 4,
    sqft: 4600,
    type: "Villa",
    images: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=80",
      "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80",
    ],
    description:
      "A private lakefront retreat offering year-round serenity just 90 minutes from Chicago. A generous boat dock, wraparound deck, and fully renovated chef's kitchen make this an entertainer's dream.",
    amenities: ["Lakefront", "Private Dock", "Boat Lift", "Hot Tub", "Stone Fireplace", "Game Room", "Wraparound Deck"],
    lat: 42.5908,
    lng: -88.4337,
    featured: false,
    yearBuilt: 2012,
    agent: {
      name: "Sophia Hartwell",
      phone: "(212) 555-0101",
      email: "sophia@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    },
  },
  {
    id: "prop-011",
    title: "Capitol Hill Townhouse",
    price: 1680000,
    priceLabel: "$1,680,000",
    location: "Capitol Hill, Washington, D.C.",
    city: "Washington",
    state: "DC",
    beds: 4,
    baths: 3,
    sqft: 2800,
    type: "House",
    images: [
      "https://images.unsplash.com/photo-1592928302636-c83cf1e1c887?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200&q=80",
      "https://images.unsplash.com/photo-1598928636135-d146006ff4be?w=1200&q=80",
    ],
    description:
      "A meticulously restored Federal-style rowhouse steps from the U.S. Capitol. Original heart-pine floors and carved mantels harmonize with a fully updated kitchen, spa bath, and private rear garden.",
    amenities: ["Private Garden", "Rooftop Deck", "Original Hardwood", "Period Fireplaces", "Wine Cellar", "1-Car Garage"],
    lat: 38.8893,
    lng: -77.0059,
    featured: false,
    yearBuilt: 1897,
    agent: {
      name: "Marcus Rivera",
      phone: "(310) 555-0188",
      email: "marcus@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    },
  },
  {
    id: "prop-012",
    title: "The Tech Campus Office",
    price: 8900000,
    priceLabel: "$8,900,000",
    location: "South of Market, San Francisco, CA",
    city: "San Francisco",
    state: "CA",
    beds: 0,
    baths: 4,
    sqft: 12000,
    type: "Commercial",
    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=1200&q=80",
    ],
    description:
      "A landmark SoMa commercial building spanning 12,000 sqft across two floors. Open plan, exposed concrete, and a private courtyard create an inspiring environment for an ambitious tech company or creative firm.",
    amenities: ["Private Courtyard", "Exposed Concrete", "Open Plan", "Server Room", "Conference Rooms", "Bike Storage", "EV Charging"],
    lat: 37.7749,
    lng: -122.4194,
    featured: false,
    yearBuilt: 2016,
    agent: {
      name: "Aisha Johnson",
      phone: "(212) 555-0247",
      email: "aisha@tghrealty.com",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    },
  },
];

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((p) => p.featured);
}

export function getPropertiesByType(type: PropertyType): Property[] {
  return properties.filter((p) => p.type === type);
}

export function getSimilarProperties(id: string, limit = 3): Property[] {
  const prop = getPropertyById(id);
  if (!prop) return [];
  return properties.filter((p) => p.id !== id && p.type === prop.type).slice(0, limit);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}
