import React from "react";
import PropertyCard from "./PropertyCard";

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: string[];
  isSuperhost: boolean;
}

interface PropertyGridProps {
  properties?: Property[];
  isLoading?: boolean;
  filter?: {
    location?: string;
    priceRange?: [number, number];
    dates?: [Date, Date];
    propertyType?: string;
  };
}

const PropertyGrid: React.FC<PropertyGridProps> = ({
  properties = defaultProperties,
  isLoading = false,
  filter = {},
}) => {
  // In a real app, we would filter properties based on the filter prop
  // For now, we'll just use the default properties

  if (isLoading) {
    return (
      <div className="bg-white w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array(8)
            .fill(0)
            .map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="rounded-lg bg-gray-200 h-48 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
};

// Default properties for development and testing
const defaultProperties: Property[] = [
  {
    id: "1",
    title: "Modern Loft in Downtown",
    location: "New York, NY",
    price: 150,
    rating: 4.92,
    reviewCount: 124,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    ],
    amenities: ["Wifi", "Kitchen", "Washer", "Dryer", "Air conditioning"],
    isSuperhost: true,
  },
  {
    id: "2",
    title: "Beachfront Villa with Pool",
    location: "Miami, FL",
    price: 350,
    rating: 4.85,
    reviewCount: 89,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    ],
    amenities: ["Pool", "Beach access", "Wifi", "Kitchen", "Free parking"],
    isSuperhost: false,
  },
  {
    id: "3",
    title: "Cozy Mountain Cabin",
    location: "Aspen, CO",
    price: 200,
    rating: 4.97,
    reviewCount: 156,
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    ],
    amenities: ["Fireplace", "Mountain view", "Wifi", "Kitchen", "Heating"],
    isSuperhost: true,
  },
  {
    id: "4",
    title: "Stylish Apartment in Historic Center",
    location: "Rome, Italy",
    price: 120,
    rating: 4.8,
    reviewCount: 201,
    images: [
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
    ],
    amenities: ["Wifi", "Kitchen", "Air conditioning", "City view"],
    isSuperhost: false,
  },
  {
    id: "5",
    title: "Luxury Penthouse with Skyline View",
    location: "Chicago, IL",
    price: 280,
    rating: 4.95,
    reviewCount: 78,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    ],
    amenities: ["Wifi", "Gym", "Pool", "Doorman", "Elevator"],
    isSuperhost: true,
  },
  {
    id: "6",
    title: "Charming Cottage by the Lake",
    location: "Lake Tahoe, CA",
    price: 175,
    rating: 4.9,
    reviewCount: 112,
    images: [
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80",
      "https://images.unsplash.com/photo-1501876725168-00c445821c9e?w=800&q=80",
      "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=800&q=80",
    ],
    amenities: ["Lake view", "Wifi", "Kitchen", "Free parking", "BBQ grill"],
    isSuperhost: false,
  },
  {
    id: "7",
    title: "Urban Treehouse Retreat",
    location: "Portland, OR",
    price: 165,
    rating: 4.98,
    reviewCount: 67,
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80",
    ],
    amenities: ["Unique design", "Wifi", "Kitchen", "Garden", "Workspace"],
    isSuperhost: true,
  },
  {
    id: "8",
    title: "Desert Oasis with Hot Tub",
    location: "Joshua Tree, CA",
    price: 190,
    rating: 4.87,
    reviewCount: 94,
    images: [
      "https://images.unsplash.com/photo-1518378188025-22bd89516ee2?w=800&q=80",
      "https://images.unsplash.com/photo-1528913775512-624d24b27b96?w=800&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    ],
    amenities: ["Hot tub", "Stargazing", "Wifi", "Fire pit", "BBQ grill"],
    isSuperhost: false,
  },
];

export default PropertyGrid;
