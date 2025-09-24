import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Star,
  MapPin,
  Home,
  Wifi,
  Car,
  Utensils,
  Tv,
  Wind,
  Users,
  Award,
  Heart,
} from "lucide-react";

const PropertyDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [guests, setGuests] = useState(1);

  // Mock property data - in a real app, this would be fetched based on the ID
  const property = {
    id: id || "1",
    title: "Luxury Beachfront Villa with Private Pool",
    description:
      "Experience the ultimate beachfront luxury in this stunning villa with panoramic ocean views. This spacious property features a private infinity pool, modern amenities, and direct beach access.",
    location: "Malibu, California",
    price: 349,
    rating: 4.92,
    reviews: 128,
    host: {
      name: "Sarah Johnson",
      joinedDate: "January 2018",
      responseRate: 99,
      isSuperhost: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    },
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-aac13aab211e?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    amenities: [
      { name: "Private Pool", icon: <Wind /> },
      { name: "Ocean View", icon: <Home /> },
      { name: "Free WiFi", icon: <Wifi /> },
      { name: "Free Parking", icon: <Car /> },
      { name: "Full Kitchen", icon: <Utensils /> },
      { name: "Smart TV", icon: <Tv /> },
      { name: "Air Conditioning", icon: <Wind /> },
      { name: "Sleeps 6", icon: <Users /> },
    ],
    details: {
      bedrooms: 3,
      beds: 4,
      bathrooms: 2.5,
      maxGuests: 6,
    },
    reviews: [
      {
        id: "1",
        user: "Michael",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
        date: "October 2023",
        rating: 5,
        comment:
          "Absolutely stunning property! The views are even better than the pictures. We had an amazing stay and will definitely be back.",
      },
      {
        id: "2",
        user: "Jessica",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
        date: "September 2023",
        rating: 5,
        comment:
          "Perfect location and beautiful home. Sarah was an excellent host and made sure we had everything we needed.",
      },
      {
        id: "3",
        user: "David",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
        date: "August 2023",
        rating: 4,
        comment:
          "Great property with amazing views. The only small issue was that the WiFi was a bit slow, but everything else was perfect.",
      },
    ],
  };

  const handleGuestsChange = (change: number) => {
    const newValue = guests + change;
    if (newValue >= 1 && newValue <= property.details.maxGuests) {
      setGuests(newValue);
    }
  };

  const calculateTotal = () => {
    // Simple calculation for demo purposes
    const nights = 5; // Assuming 5 nights
    const subtotal = property.price * nights;
    const serviceFee = subtotal * 0.12;
    const cleaningFee = 85;
    const total = subtotal + serviceFee + cleaningFee;

    return {
      nights,
      subtotal,
      serviceFee,
      cleaningFee,
      total,
    };
  };

  const totals = calculateTotal();

  return (
    <div className="bg-background min-h-screen pb-16">
      {/* Property Header */}
      <div className="container mx-auto px-4 pt-8">
        <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              <Star className="h-4 w-4 fill-yellow-400 stroke-yellow-400 mr-1" />
              <span className="font-medium">{property.rating}</span>
              <span className="mx-1">·</span>
              <span className="text-muted-foreground underline">
                {property.reviews.length} reviews
              </span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="text-muted-foreground">{property.location}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1"
            >
              <Heart className="h-4 w-4" />
              Save
            </Button>
            <Button variant="outline" size="sm">
              Share
            </Button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="container mx-auto px-4 mb-8">
        <Carousel className="w-full">
          <CarouselContent>
            {property.images.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/1">
                <div className="p-1">
                  <div className="overflow-hidden rounded-xl aspect-video">
                    <img
                      src={image}
                      alt={`Property image ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2">
            {/* Host Info */}
            <div className="flex items-center justify-between mb-6 pb-6 border-b">
              <div>
                <h2 className="text-2xl font-semibold mb-1">
                  Hosted by {property.host.name}
                </h2>
                <p className="text-muted-foreground">
                  {property.details.bedrooms} bedrooms • {property.details.beds}{" "}
                  beds • {property.details.bathrooms} bathrooms • Up to{" "}
                  {property.details.maxGuests} guests
                </p>
              </div>
              <div className="flex items-center">
                <Avatar className="h-14 w-14">
                  <AvatarImage
                    src={property.host.avatar}
                    alt={property.host.name}
                  />
                  <AvatarFallback>
                    {property.host.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                {property.host.isSuperhost && (
                  <Badge
                    variant="outline"
                    className="ml-2 flex items-center gap-1"
                  >
                    <Award className="h-3 w-3" />
                    Superhost
                  </Badge>
                )}
              </div>
            </div>

            {/* Property Description */}
            <div className="mb-8 pb-6 border-b">
              <h3 className="text-xl font-semibold mb-4">About this place</h3>
              <p className="text-muted-foreground">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="mb-8 pb-6 border-b">
              <h3 className="text-xl font-semibold mb-4">
                What this place offers
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="text-muted-foreground">{amenity.icon}</div>
                    <span>{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Star className="h-5 w-5 fill-yellow-400 stroke-yellow-400 mr-2" />
                <span className="text-xl font-semibold">{property.rating}</span>
                <span className="mx-1">·</span>
                <span className="text-xl font-semibold">
                  {property.reviews.length} reviews
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {property.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="border-b pb-4 mb-4 last:border-0"
                  >
                    <div className="flex items-center mb-2">
                      <Avatar className="h-10 w-10 mr-3">
                        <AvatarImage src={review.avatar} alt={review.user} />
                        <AvatarFallback>{review.user.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{review.user}</p>
                        <p className="text-sm text-muted-foreground">
                          {review.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center mb-2">
                      {Array(5)
                        .fill(0)
                        .map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < review.rating ? "fill-yellow-400 stroke-yellow-400" : "stroke-gray-300"} mr-1`}
                          />
                        ))}
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Card className="shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold">
                        ${property.price}
                      </span>
                      <span className="text-muted-foreground"> / night</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 stroke-yellow-400 mr-1" />
                      <span>{property.rating}</span>
                      <span className="mx-1">·</span>
                      <span className="text-muted-foreground underline">
                        {property.reviews.length} reviews
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="calendar">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="calendar">Dates</TabsTrigger>
                      <TabsTrigger value="guests">Guests</TabsTrigger>
                    </TabsList>
                    <TabsContent value="calendar" className="mt-4">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        className="rounded-md border"
                      />
                    </TabsContent>
                    <TabsContent value="guests" className="mt-4">
                      <div className="flex items-center justify-between p-4 border rounded-md">
                        <div>
                          <p className="font-medium">Guests</p>
                          <p className="text-sm text-muted-foreground">
                            Max {property.details.maxGuests} guests
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleGuestsChange(-1)}
                            disabled={guests <= 1}
                          >
                            -
                          </Button>
                          <span className="w-6 text-center">{guests}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleGuestsChange(1)}
                            disabled={guests >= property.details.maxGuests}
                          >
                            +
                          </Button>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="mt-6">
                    <Button className="w-full" size="lg">
                      Reserve
                    </Button>
                    <p className="text-center text-sm text-muted-foreground mt-2">
                      You won't be charged yet
                    </p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="flex justify-between">
                      <span className="underline">
                        ${property.price} x {totals.nights} nights
                      </span>
                      <span>${totals.subtotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="underline">Cleaning fee</span>
                      <span>${totals.cleaningFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="underline">Service fee</span>
                      <span>${Math.round(totals.serviceFee)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold">
                      <span>Total before taxes</span>
                      <span>${Math.round(totals.total)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailPage;
