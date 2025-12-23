import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LocationSelector } from '@/components/LocationSelector';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Users, MapPin, Loader2, User, Filter, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { searchAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface Flatmate {
  id: number;
  user_id: number;
  gender: string;
  budget: number;
  profession: string;
  lifestyle_tags: string[];
  city: string;
  area: string | null;
  description: string | null;
  pets: boolean;
  smoking: boolean;
  food_preference: string;
  match_percentage?: number;
  match_level?: string;
}

const Flatmates = () => {
  const { toast } = useToast();

  // Location state
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');

  // Filter state
  const [gender, setGender] = useState('all');
  const [budgetRange, setBudgetRange] = useState([0, 50000]);
  const [profession, setProfession] = useState('all');
  const [foodPreference, setFoodPreference] = useState('all');
  const [petsAllowed, setPetsAllowed] = useState(false);
  const [smokingAllowed, setSmokingAllowed] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Data state
  const [flatmates, setFlatmates] = useState<Flatmate[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchFlatmates();
  }, [city, area, gender, budgetRange, profession, foodPreference, petsAllowed, smokingAllowed, verifiedOnly]);

  const fetchFlatmates = async () => {
    try {
      setIsLoading(true);
      const preferences: any = {};

      // Location
      if (city && city !== 'all') preferences.city = city;
      if (area && area !== 'all') preferences.area = area;

      // Budget
      if (budgetRange[1] < 50000) preferences.budget = budgetRange[1];

      // Gender
      if (gender && gender !== 'all') preferences.gender = gender;

      // Profession
      if (profession && profession !== 'all') preferences.profession = profession;

      // Food preference
      if (foodPreference && foodPreference !== 'all') preferences.food_preference = foodPreference;

      // Lifestyle
      if (petsAllowed) preferences.pets = true;
      if (smokingAllowed) preferences.smoking = true;

      // Minimum match percentage (default 60%)
      preferences.min_match = 60;

      const data = await searchAPI.searchMatchedFlatmates(preferences);
      setFlatmates(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load flatmates',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearAllFilters = () => {
    setCity('');
    setArea('');
    setGender('all');
    setBudgetRange([0, 50000]);
    setProfession('all');
    setFoodPreference('all');
    setPetsAllowed(false);
    setSmokingAllowed(false);
    setVerifiedOnly(false);
  };

  const activeFilterCount =
    (city && city !== 'all' ? 1 : 0) +
    (area && area !== 'all' ? 1 : 0) +
    (gender && gender !== 'all' ? 1 : 0) +
    (budgetRange[1] < 50000 ? 1 : 0) +
    (profession && profession !== 'all' ? 1 : 0) +
    (foodPreference && foodPreference !== 'all' ? 1 : 0) +
    (petsAllowed ? 1 : 0) +
    (smokingAllowed ? 1 : 0) +
    (verifiedOnly ? 1 : 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-soft">
                <Users className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-3xl font-bold">Find Flatmates</h1>
            </div>
            <p className="text-muted-foreground">
              Discover compatible roommates based on location, lifestyle, and preferences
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
            <Card className="rounded-2xl shadow-card border-primary/10 mb-6 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5 text-primary" />
                  Filters
                </CardTitle>
                <CardDescription>Refine your search with detailed filters</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Gender & Profession */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Gender</Label>
                    <Select value={gender} onValueChange={setGender}>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Any Gender" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="all">Any Gender</SelectItem>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Profession</Label>
                    <Select value={profession} onValueChange={setProfession}>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="all">Any</SelectItem>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="professional">Working Professional</SelectItem>
                        <SelectItem value="remote">Remote Worker</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Budget Range */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-semibold">Maximum Budget</Label>
                    <span className="text-sm text-muted-foreground">
                      Up to ₹{budgetRange[1].toLocaleString()}
                    </span>
                  </div>
                  <Slider
                    value={budgetRange}
                    onValueChange={setBudgetRange}
                    min={0}
                    max={50000}
                    step={1000}
                    className="w-full"
                  />
                </div>

                {/* Food Preference */}
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Food Preference</Label>
                  <Select value={foodPreference} onValueChange={setFoodPreference}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="all">Any</SelectItem>
                      <SelectItem value="veg">Vegetarian</SelectItem>
                      <SelectItem value="non-veg">Non-Vegetarian</SelectItem>
                      <SelectItem value="both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Lifestyle Preferences */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold">Lifestyle Preferences</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="pets"
                        checked={petsAllowed}
                        onCheckedChange={(checked) => setPetsAllowed(checked as boolean)}
                      />
                      <label htmlFor="pets" className="text-sm cursor-pointer">
                        Pet Friendly
                      </label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="smoking"
                        checked={smokingAllowed}
                        onCheckedChange={(checked) => setSmokingAllowed(checked as boolean)}
                      />
                      <label htmlFor="smoking" className="text-sm cursor-pointer">
                        Smoker
                      </label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="verified"
                        checked={verifiedOnly}
                        onCheckedChange={(checked) => setVerifiedOnly(checked as boolean)}
                      />
                      <label htmlFor="verified" className="text-sm cursor-pointer">
                        Verified Only
                      </label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Results Count */}
          {!isLoading && (
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                {flatmates.length} {flatmates.length === 1 ? 'flatmate' : 'flatmates'} found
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
          {!isLoading && flatmates.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {flatmates.map((flatmate, index) => (
                <Card
                  key={flatmate.id}
                  className="rounded-2xl shadow-card overflow-hidden hover:shadow-lg transition-all animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Avatar */}
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <div className="h-24 w-24 rounded-full gradient-lavender flex items-center justify-center shadow-lg">
                      <User className="h-12 w-12 text-primary-foreground" />
                    </div>

                    {/* Match Percentage Badge */}
                    {flatmate.match_percentage !== undefined && (
                      <div className="absolute top-3 right-3">
                        <Badge
                          className={`text-sm font-bold ${flatmate.match_level === 'excellent'
                              ? 'bg-green-500 hover:bg-green-600'
                              : flatmate.match_level === 'good'
                                ? 'bg-yellow-500 hover:bg-yellow-600'
                                : flatmate.match_level === 'fair'
                                  ? 'bg-orange-500 hover:bg-orange-600'
                                  : 'bg-gray-500 hover:bg-gray-600'
                            }`}
                        >
                          <Sparkles className="h-3 w-3 mr-1" />
                          {flatmate.match_percentage}% Match
                        </Badge>
                      </div>
                    )}
                  </div>

                  <CardHeader>
                    <CardTitle className="text-xl capitalize">
                      {flatmate.gender} • {flatmate.profession}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {flatmate.area && flatmate.city
                        ? `${flatmate.area}, ${flatmate.city}`
                        : flatmate.city}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Budget</span>
                        <span className="text-lg font-bold text-primary">
                          ₹{flatmate.budget.toLocaleString()}
                        </span>
                      </div>

                      {/* Preference Badges */}
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="text-xs capitalize">
                          {flatmate.food_preference}
                        </Badge>
                        {flatmate.pets && (
                          <Badge variant="outline" className="text-xs">
                            Pet Friendly
                          </Badge>
                        )}
                        {flatmate.smoking && (
                          <Badge variant="outline" className="text-xs">
                            Smoker
                          </Badge>
                        )}
                      </div>

                      {flatmate.lifestyle_tags && flatmate.lifestyle_tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {flatmate.lifestyle_tags.slice(0, 3).map((tag, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {flatmate.lifestyle_tags.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{flatmate.lifestyle_tags.length - 3} more
                            </Badge>
                          )}
                        </div>
                      )}

                      {flatmate.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {flatmate.description}
                        </p>
                      )}

                      <Button className="w-full rounded-xl gradient-primary">
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && flatmates.length === 0 && (
            <Card className="rounded-2xl shadow-card">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Users className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No flatmates found</h3>
                <p className="text-muted-foreground text-center mb-6">
                  {activeFilterCount > 0
                    ? 'No flatmates match your criteria. Try adjusting your filters.'
                    : 'Select a city to see available flatmates'}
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

export default Flatmates;
