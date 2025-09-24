import React, { useState } from "react";
import { Search, MapPin, Filter, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "./ui/select";
import { Popover, PopoverTrigger, PopoverContent } from "./ui/popover";
import { Calendar } from "./ui/calendar";
import { Slider } from "./ui/slider";
import { Badge } from "./ui/badge";
import PropertyGrid from "./PropertyGrid";
import MapView from "./MapView";

const propertyTypes = [
  { id: "all", label: "All" },
  { id: "house", label: "House" },
  { id: "apartment", label: "Apartment" },
  { id: "villa", label: "Villa" },
  { id: "cabin", label: "Cabin" },
  { id: "beachfront", label: "Beachfront" },
  { id: "countryside", label: "Countryside" },
];

const HomePage = () => {
  const [view, setView] = useState("grid");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [priceRange, setPriceRange] = useState([50, 500]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background border-b py-4 px-6">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-primary">StayBnB</span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4">
            <div className="flex items-center border rounded-full px-4 py-2 shadow-sm">
              <Input
                type="text"
                placeholder="Search destinations"
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-2"
              />
              <div className="h-6 w-px bg-border mx-2" />
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    className="text-sm font-normal justify-start px-2"
                  >
                    Any week
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <div className="h-6 w-px bg-border mx-2" />
              <Button
                variant="ghost"
                className="text-sm font-normal justify-start px-2"
              >
                Add guests
              </Button>
              <Button size="icon" variant="ghost" className="ml-2">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              Become a Host
            </Button>
            <Button variant="default" size="sm">
              Sign in
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto py-6 px-4">
        {/* Property Type Filters */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            {propertyTypes.map((type) => (
              <Button
                key={type.id}
                variant="ghost"
                className="rounded-full px-4 py-2 whitespace-nowrap"
              >
                {type.label}
              </Button>
            ))}
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Price range</h3>
                  <Slider
                    defaultValue={[50, 500]}
                    max={1000}
                    step={10}
                    value={priceRange}
                    onValueChange={setPriceRange}
                  />
                  <div className="flex items-center justify-between mt-2">
                    <div className="border rounded p-2 text-sm">
                      ${priceRange[0]}
                    </div>
                    <div className="border rounded p-2 text-sm">
                      ${priceRange[1]}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Rooms and beds</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, "4+"].map((num) => (
                      <Button
                        key={num}
                        variant="outline"
                        className="text-center"
                      >
                        {num}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Property type</h3>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {propertyTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-2 flex justify-between">
                  <Button variant="outline">Clear all</Button>
                  <Button>Show results</Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* View Toggle */}
        <div className="mb-6">
          <Tabs defaultValue="grid" value={view} onValueChange={setView}>
            <TabsList className="grid w-[200px] grid-cols-2">
              <TabsTrigger value="grid">Grid View</TabsTrigger>
              <TabsTrigger value="map">Map View</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold">300+ stays in selected area</h2>
          <div className="flex gap-2 mt-2">
            <Badge variant="outline">
              Price: ${priceRange[0]}-${priceRange[1]}
            </Badge>
            {selectedDate && (
              <Badge variant="outline">
                Date: {selectedDate.toLocaleDateString()}
              </Badge>
            )}
          </div>
        </div>

        {/* Property Grid or Map View */}
        {view === "grid" ? (
          <PropertyGrid />
        ) : (
          <div className="h-[600px] w-full">
            <MapView />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-muted py-8 px-6 mt-12">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li>Help Center</li>
                <li>Safety information</li>
                <li>Cancellation options</li>
                <li>Our COVID-19 Response</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Community</h3>
              <ul className="space-y-2 text-sm">
                <li>Disaster relief housing</li>
                <li>Support refugees</li>
                <li>Combating discrimination</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Hosting</h3>
              <ul className="space-y-2 text-sm">
                <li>Try hosting</li>
                <li>Protection for hosts</li>
                <li>Explore hosting resources</li>
                <li>Visit our community forum</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">About</h3>
              <ul className="space-y-2 text-sm">
                <li>Newsroom</li>
                <li>Learn about new features</li>
                <li>Letter from our founders</li>
                <li>Careers</li>
                <li>Investors</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm">
              © 2023 StayBnB, Inc. · Privacy · Terms · Sitemap
            </div>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <span className="text-sm font-medium">English (US)</span>
              <span className="text-sm font-medium">$ USD</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
