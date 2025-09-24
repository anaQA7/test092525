import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, X } from "lucide-react";

interface Property {
  id: string;
  title: string;
  price: number;
  rating: number;
  image: string;
  lat: number;
  lng: number;
}

interface MapViewProps {
  properties?: Property[];
  onPropertySelect?: (propertyId: string) => void;
}

const MapView = ({
  properties = [
    {
      id: "1",
      title: "Modern Downtown Apartment",
      price: 120,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80",
      lat: 40.7128,
      lng: -74.006,
    },
    {
      id: "2",
      title: "Cozy Beach House",
      price: 200,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&q=80",
      lat: 40.72,
      lng: -73.98,
    },
    {
      id: "3",
      title: "Mountain View Cabin",
      price: 150,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600&q=80",
      lat: 40.73,
      lng: -74.02,
    },
  ],
  onPropertySelect = () => {},
}: MapViewProps) => {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  );

  // This would be replaced with an actual map implementation like Google Maps or Mapbox
  // For now, we'll create a placeholder with property markers

  const handleMarkerClick = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleClosePreview = () => {
    setSelectedProperty(null);
  };

  const handleViewProperty = (propertyId: string) => {
    onPropertySelect(propertyId);
  };

  return (
    <div className="relative w-full h-[600px] rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
      {/* Placeholder for the actual map */}
      <div className="w-full h-full bg-[#e8f0fe] flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p className="text-lg font-medium">Interactive Map</p>
          <p className="text-sm">Map integration would be implemented here</p>
        </div>

        {/* Property markers */}
        {properties.map((property) => (
          <div
            key={property.id}
            className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(property.lng + 74.01) * 500}px`, // Simple placeholder positioning
              top: `${(40.73 - property.lat) * 500 + 300}px`,
            }}
            onClick={() => handleMarkerClick(property)}
          >
            <div className="flex flex-col items-center">
              <div className="bg-primary text-primary-foreground rounded-full p-2 shadow-lg hover:scale-110 transition-transform">
                <MapPin size={20} />
              </div>
              <div className="bg-white px-2 py-1 rounded-md shadow-md mt-1 text-xs font-medium">
                ${property.price}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Property preview popup */}
      {selectedProperty && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-72">
          <Card className="shadow-lg">
            <div className="relative">
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                className="w-full h-32 object-cover"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-1 right-1 bg-white/80 hover:bg-white rounded-full"
                onClick={handleClosePreview}
              >
                <X size={16} />
              </Button>
            </div>
            <CardContent className="p-3">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium text-sm line-clamp-1">
                  {selectedProperty.title}
                </h3>
                <div className="flex items-center">
                  <span className="text-xs">★ {selectedProperty.rating}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-sm font-bold">
                  ${selectedProperty.price}{" "}
                  <span className="text-xs font-normal">night</span>
                </p>
                <Button
                  size="sm"
                  onClick={() => handleViewProperty(selectedProperty.id)}
                  className="text-xs h-8"
                >
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Map controls - would be replaced with actual map controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button variant="outline" size="icon" className="bg-white">
          <span className="text-lg">+</span>
        </Button>
        <Button variant="outline" size="icon" className="bg-white">
          <span className="text-lg">-</span>
        </Button>
      </div>
    </div>
  );
};

export default MapView;
