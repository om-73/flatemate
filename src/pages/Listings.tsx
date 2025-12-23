import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LocationSelector } from '@/components/LocationSelector';
import { FilterPanel, FilterState } from '@/components/FilterPanel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, MapPin, Users, Loader2, Home, Navigation, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { searchAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface Flat {
  id: number;
  location: string;
  city: string | null;
  area: string | null;
  rent: number;
  bhk: number | null;
  sharing_type: string;
  amenities: string[];
  images: string[];
  description: string;
  availability: boolean;
  gender_preference: string | null;
  food_preference: string | null;
  furnished_status: string | null;
  pets_allowed: boolean;
}

const INITIAL_FILTERS: FilterState = {
  bhk: 'all',
  sharingType: 'all',
  furnishedStatus: 'all',
  budgetRange: [0, 100000],
  genderPreference: 'all',
  foodPreference: 'all',
  smokingAllowed: false,
  alcoholAllowed: false,
  petsAllowed: false,
  profession: 'all',
  amenities: [],
  maxOccupants: 'all',
  verifiedOnly: false,
  availableImmediately: false,
};

const Listings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Location state
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  // Filter state
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

  // Data state
  const [flats, setFlats] = useState<Flat[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchFlats();
  }, [city, area, filters]);

  const detectLocation = async () => {
    if (!navigator.geolocation) {
      toast({
        title: 'Not Supported',
        description: 'Geolocation is not supported by your browser',
        variant: 'destructive',
      });
      return;
    }

    setIsDetectingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&format=json`
          );
          const data = await response.json();

          const detectedCity = data.address?.city || data.address?.town || data.address?.state;

          if (detectedCity) {
            setCity(detectedCity);
            toast({
              title: 'Location Detected',
              description: `Showing flats in ${detectedCity}`,
            });
          } else {
            toast({
              title: 'Location Detected',
              description: 'Please select your city manually',
            });
          }
        } catch (error) {
          toast({
            title: 'Error',
            description: 'Failed to detect location. Please select manually.',
            variant: 'destructive',
          });
        } finally {
          setIsDetectingLocation(false);
        }
      },
      (error) => {
        setIsDetectingLocation(false);
        toast({
          title: 'Permission Denied',
          description: 'Please allow location access or select city manually',
          variant: 'destructive',
        });
      }
    );
  };

  const fetchFlats = async () => {
    try {
      setIsLoading(true);
      const apiFilters: any = {};

      // Location
      if (city && city !== 'all') apiFilters.city = city;
      if (area && area !== 'all') apiFilters.area = area;

      // Budget
      apiFilters.rent_min = filters.budgetRange[0];
      apiFilters.rent_max = filters.budgetRange[1];

      // Property
      if (filters.bhk && filters.bhk !== 'all') apiFilters.bhk = parseInt(filters.bhk);
      if (filters.sharingType && filters.sharingType !== 'all') apiFilters.sharing_type = filters.sharingType;
      if (filters.furnishedStatus && filters.furnishedStatus !== 'all') apiFilters.furnished_status = filters.furnishedStatus;

      // Gender
      if (filters.genderPreference && filters.genderPreference !== 'all') apiFilters.gender_preference = filters.genderPreference;

      // Food/Lifestyle
      if (filters.foodPreference && filters.foodPreference !== 'all') apiFilters.food_preference = filters.foodPreference;
      if (filters.smokingAllowed) apiFilters.smoking_allowed = true;
      if (filters.alcoholAllowed) apiFilters.alcohol_allowed = true;
      if (filters.petsAllowed) apiFilters.pets_allowed = true;

      // Profession
      if (filters.profession && filters.profession !== 'all') apiFilters.profession = filters.profession;

      // Amenities
      if (filters.amenities.length > 0) apiFilters.amenities = filters.amenities.join(',');

      // Occupancy
      if (filters.maxOccupants && filters.maxOccupants !== 'all') apiFilters.max_occupants = parseInt(filters.maxOccupants);

      // Other
      if (filters.verifiedOnly) apiFilters.verified = true;
      if (filters.availableImmediately) apiFilters.availability = true;

      const data = await searchAPI.searchFlats(apiFilters);
      setFlats(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load flats',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearAllFilters = () => {
    setCity('');
    setArea('');
    setFilters(INITIAL_FILTERS);
  };

  const activeFilterCount = Object.entries(filters).filter(([key, value]) => {
    if (key === 'budgetRange') return value[0] > 0 || value[1] < 100000;
    if (key === 'amenities') return (value as string[]).length > 0;
    if (typeof value === 'boolean') return value;
    return value && value !== 'all' && value !== '';
  }).length + (city && city !== 'all' ? 1 : 0) + (area && area !== 'all' ? 1 : 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-soft">
                <Building2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-3xl font-bold">Explore Flats</h1>
            </div>
            <p className="text-muted-foreground">
              Find your perfect living space with smart location detection and comprehensive filters
            </p>
          </div>

          {/* Location Selection */}
          <div className="mb-6">
            <Card className="rounded-2xl shadow-card border-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Location
                </CardTitle>
                <CardDescription>
                  Select your preferred city and area
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LocationSelector
                  city={city}
                  area={area}
                  onCityChange={setCity}
                  onAreaChange={setArea}
                />
              </CardContent>
            </Card>
          </div>

          {/* Filters Toggle */}
          <div className="mb-6 flex items-center gap-3">
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className="rounded-xl"
            >
              <Filter className="h-4 w-4 mr-2" />
              {showFilters ? 'Hide' : 'Show'} Filters
              {activeFilterCount > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {activeFilterCount}
                </Badge>
              )}
              {showFilters ? <ChevronUp className="h-4 w-4 ml-2" /> : <ChevronDown className="h-4 w-4 ml-2" />}
            </Button>

            {activeFilterCount > 0 && (
              <Button
                onClick={clearAllFilters}
                variant="ghost"
                className="rounded-xl"
              >
                Clear All Filters
              </Button>
            )}
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mb-6 animate-fade-in">
              <FilterPanel
                filters={filters}
                onFiltersChange={setFilters}
                onClearFilters={() => setFilters(INITIAL_FILTERS)}
              />
            </div>
          )}

          {/* Results Count */}
          {!isLoading && (
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                {flats.length} {flats.length === 1 ? 'flat' : 'flats'} found
                {city && city !== 'all' && ` in ${city}`}
                {area && area !== 'all' && ` - ${area}`}
              </p>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {/* Results Grid */}
          {!isLoading && flats.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {flats.map((flat, index) => (
                <Card
                  key={flat.id}
                  className="rounded-2xl shadow-card overflow-hidden hover:shadow-lg transition-all cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => navigate(`/listings/${flat.id}`)}
                >
                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5">
                    {flat.images && flat.images.length > 0 ? (
                      <img
                        src={flat.images[0]}
                        alt={flat.location}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Home className="h-16 w-16 text-primary/30" />
                      </div>
                    )}
                    {flat.availability && (
                      <Badge className="absolute top-3 left-3 bg-green-500">
                        Available
                      </Badge>
                    )}
                    {flat.furnished_status && (
                      <Badge className="absolute top-3 right-3" variant="secondary">
                        {flat.furnished_status}
                      </Badge>
                    )}
                  </div>

                  <CardHeader>
                    <CardTitle className="text-xl">
                      {flat.bhk ? `${flat.bhk} BHK` : 'Flat'} - {flat.sharing_type}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {flat.area && flat.city
                        ? `${flat.area}, ${flat.city}`
                        : flat.city || flat.location}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">
                          ₹{flat.rent.toLocaleString()}
                        </span>
                        <span className="text-sm text-muted-foreground">/month</span>
                      </div>

                      {/* Preference Badges */}
                      <div className="flex flex-wrap gap-1">
                        {flat.gender_preference && flat.gender_preference !== 'any' && (
                          <Badge variant="outline" className="text-xs capitalize">
                            {flat.gender_preference}
                          </Badge>
                        )}
                        {flat.food_preference && flat.food_preference !== 'any' && (
                          <Badge variant="outline" className="text-xs capitalize">
                            {flat.food_preference}
                          </Badge>
                        )}
                        {flat.pets_allowed && (
                          <Badge variant="outline" className="text-xs">
                            Pets OK
                          </Badge>
                        )}
                      </div>

                      {flat.amenities && flat.amenities.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {flat.amenities.slice(0, 3).map((amenity, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {amenity}
                            </Badge>
                          ))}
                          {flat.amenities.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{flat.amenities.length - 3} more
                            </Badge>
                          )}
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span className="capitalize">{flat.sharing_type}</span>
                      </div>

                      <Button className="w-full rounded-xl gradient-primary">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && flats.length === 0 && (
            <Card className="rounded-2xl shadow-card">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Building2 className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No flats found</h3>
                <p className="text-muted-foreground text-center mb-6">
                  {activeFilterCount > 0
                    ? 'No flats match your criteria. Try adjusting your filters.'
                    : 'Select a city to see available flats'}
                </p>
                {activeFilterCount > 0 && (
                  <Button
                    variant="outline"
                    onClick={clearAllFilters}
                    className="rounded-xl"
                  >
                    Clear All Filters
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Listings;
