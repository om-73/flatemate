import { FlatListing } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { MapPin, Wifi, Car, Home, Dumbbell, Shield, TreePine, Waves, Users, PawPrint, CheckCircle } from 'lucide-react';

interface FlatListingCardProps {
  listing: FlatListing;
  onRequestJoin?: (listing: FlatListing) => void;
}

const amenityIcons: Record<string, React.ElementType> = {
  WiFi: Wifi,
  Parking: Car,
  Balcony: Home,
  Gym: Dumbbell,
  Security: Shield,
  Garden: TreePine,
  Pool: Waves,
  Clubhouse: Users,
  'Power Backup': Shield,
};

export function FlatListingCard({ listing, onRequestJoin }: FlatListingCardProps) {
  return (
    <div className="group bg-card card-lavender overflow-hidden transition-all duration-300">
      {/* Image Carousel */}
      <div className="relative">
        <Carousel className="w-full">
          <CarouselContent>
            {listing.images.map((image, index) => (
              <CarouselItem key={index}>
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={image}
                    alt={`${listing.locality} - Image ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground" />
          <CarouselNext className="right-2 bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground" />
        </Carousel>

        {/* BHK Badge */}
        <Badge className="absolute top-4 left-4 gradient-lavender text-primary-foreground rounded-full px-4 py-1 font-semibold shadow-lavender">
          {listing.bhkType}
        </Badge>

        {/* Pet Friendly Badge */}
        {listing.petFriendly && (
          <Badge variant="secondary" className="absolute top-4 right-4 rounded-full bg-accent/90 backdrop-blur-sm">
            <PawPrint className="h-3 w-3 mr-1" />
            Pet Friendly
          </Badge>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-2xl font-bold gradient-text font-heading">
            ₹{listing.rent.toLocaleString()}
          </span>
          <span className="text-muted-foreground font-body">/month</span>
        </div>

        <p className="text-sm text-muted-foreground font-body mb-1">
          Deposit: ₹{listing.deposit.toLocaleString()}
        </p>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm mb-3 font-body">
          <MapPin className="h-4 w-4 text-primary icon-hover" />
          <span className="truncate">{listing.address}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground font-body mb-4 line-clamp-2">
          {listing.description}
        </p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {listing.amenities.slice(0, 5).map((amenity) => {
            const Icon = amenityIcons[amenity] || Home;
            return (
              <Badge
                key={amenity}
                variant="outline"
                className="rounded-full text-xs flex items-center gap-1 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Icon className="h-3 w-3" />
                {amenity}
              </Badge>
            );
          })}
          {listing.amenities.length > 5 && (
            <Badge variant="outline" className="rounded-full text-xs">
              +{listing.amenities.length - 5}
            </Badge>
          )}
        </div>

        {/* Owner Info */}
        <div className="flex items-center gap-3 p-3 bg-accent/50 rounded-xl mb-4">
          <div className="relative">
            <Avatar className="h-10 w-10 ring-2 ring-primary/20">
              <AvatarImage src={listing.ownerAvatar} alt={listing.ownerName} />
              <AvatarFallback className="gradient-lavender text-primary-foreground font-bold">
                {listing.ownerName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center border-2 border-background">
              <CheckCircle className="h-2.5 w-2.5 text-primary-foreground" />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium font-heading">{listing.ownerName}</p>
            <p className="text-xs text-muted-foreground">Verified Owner</p>
          </div>
        </div>

        {/* Action Button */}
        <Button
          variant="lavender"
          onClick={() => onRequestJoin?.(listing)}
          className="w-full"
          disabled={!listing.available}
        >
          {listing.available ? 'Request To Join' : 'Not Available'}
        </Button>
      </div>
    </div>
  );
}
