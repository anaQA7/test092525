import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: string[];
  superhost?: boolean;
}

const PropertyCard = ({
  id = "1",
  title = "Cozy Apartment in Downtown",
  location = "San Francisco, California",
  price = 120,
  rating = 4.8,
  reviewCount = 124,
  images = [
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80",
  ],
  amenities = ["Wifi", "Kitchen", "Workspace", "Free parking"],
  superhost = false,
}: PropertyCardProps) => {
  return (
    <Link to={`/property/${id}`} className="block">
      <Card className="overflow-hidden h-full bg-white hover:shadow-lg transition-shadow duration-300">
        <div className="relative">
          <Carousel className="w-full">
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-[4/3] relative">
                    <img
                      src={image}
                      alt={`${title} - image ${index + 1}`}
                      className="object-cover w-full h-full rounded-t-lg"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>

          {superhost && (
            <Badge className="absolute top-3 left-3 bg-white text-black">
              Superhost
            </Badge>
          )}
        </div>

        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-medium text-lg line-clamp-1">{title}</h3>
            <div className="flex items-center">
              <Star className="h-4 w-4 fill-current text-yellow-500 mr-1" />
              <span>{rating.toFixed(1)}</span>
              <span className="text-gray-500 text-sm ml-1">
                ({reviewCount})
              </span>
            </div>
          </div>

          <p className="text-gray-500 mb-2">{location}</p>

          <div className="flex flex-wrap gap-1 mb-3">
            {amenities.slice(0, 3).map((amenity, index) => (
              <Badge key={index} variant="outline" className="bg-gray-100">
                {amenity}
              </Badge>
            ))}
            {amenities.length > 3 && (
              <Badge variant="outline" className="bg-gray-100">
                +{amenities.length - 3} more
              </Badge>
            )}
          </div>

          <div className="mt-2">
            <span className="font-semibold">${price}</span>
            <span className="text-gray-500"> / night</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default PropertyCard;
