import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Search, SlidersHorizontal, ChevronDown, X, MapPin } from 'lucide-react';
import { cities, bhkOptions, lifestyleTagOptions } from '@/lib/mockData';

interface SearchFiltersProps {
  onFiltersChange?: (filters: FilterState) => void;
}

export interface FilterState {
  city: string;
  locality: string;
  bhk: string;
  budgetRange: [number, number];
  nature: string;
  gender: string;
  cleanliness: string;
  petFriendly: boolean;
  occupation: string;
  smoking: string;
  selectedTags: string[];
}

const defaultFilters: FilterState = {
  city: '',
  locality: '',
  bhk: '',
  budgetRange: [5000, 50000],
  nature: '',
  gender: '',
  cleanliness: '',
  petFriendly: false,
  occupation: '',
  smoking: '',
  selectedTags: [],
};

export function SearchFilters({ onFiltersChange }: SearchFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const toggleTag = (tag: string) => {
    const newTags = filters.selectedTags.includes(tag)
      ? filters.selectedTags.filter((t) => t !== tag)
      : [...filters.selectedTags, tag];
    updateFilter('selectedTags', newTags);
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
    onFiltersChange?.(defaultFilters);
  };

  const activeFilterCount = [
    filters.city,
    filters.locality,
    filters.bhk,
    filters.nature,
    filters.gender,
    filters.cleanliness,
    filters.occupation,
    filters.smoking,
    filters.petFriendly,
    filters.selectedTags.length > 0,
  ].filter(Boolean).length;

  return (
    <div className="w-full">
      {/* Main Search Bar */}
      <div className="bg-card rounded-2xl shadow-card p-4 mb-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* City Select */}
          <div className="flex-1">
            <Select value={filters.city} onValueChange={(v) => updateFilter('city', v)}>
              <SelectTrigger className="rounded-xl h-12">
                <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent className="bg-card">
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Locality Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search locality..."
              value={filters.locality}
              onChange={(e) => updateFilter('locality', e.target.value)}
              className="pl-10 rounded-xl h-12"
            />
          </div>

          {/* BHK Select */}
          <div className="w-full md:w-40">
            <Select value={filters.bhk} onValueChange={(v) => updateFilter('bhk', v)}>
              <SelectTrigger className="rounded-xl h-12">
                <SelectValue placeholder="BHK Type" />
              </SelectTrigger>
              <SelectContent className="bg-card">
                {bhkOptions.map((bhk) => (
                  <SelectItem key={bhk} value={bhk}>
                    {bhk}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Filter Toggle Button */}
          <Button
            variant="outline"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-xl h-12 px-6 relative"
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filters
            {activeFilterCount > 0 && (
              <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full gradient-primary text-primary-foreground text-xs flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown
              className={`ml-2 h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </Button>
        </div>
      </div>

      {/* Expanded Filters Panel */}
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleContent className="animate-slide-up">
          <div className="bg-card rounded-2xl shadow-card p-6 glass">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Advanced Filters</h3>
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
                <X className="h-4 w-4 mr-1" />
                Clear All
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Budget Range */}
              <div className="space-y-3">
                <Label>Budget Range (₹{filters.budgetRange[0].toLocaleString()} - ₹{filters.budgetRange[1].toLocaleString()})</Label>
                <Slider
                  value={filters.budgetRange}
                  min={5000}
                  max={50000}
                  step={1000}
                  onValueChange={(v) => updateFilter('budgetRange', v as [number, number])}
                  className="mt-2"
                />
              </div>

              {/* Nature/Personality */}
              <div className="space-y-3">
                <Label>Personality Type</Label>
                <Select value={filters.nature} onValueChange={(v) => updateFilter('nature', v)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    <SelectItem value="introvert">Introvert</SelectItem>
                    <SelectItem value="extrovert">Extrovert</SelectItem>
                    <SelectItem value="mixed">Mixed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Gender Preference */}
              <div className="space-y-3">
                <Label>Gender Preference</Label>
                <Select value={filters.gender} onValueChange={(v) => updateFilter('gender', v)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Cleanliness Level */}
              <div className="space-y-3">
                <Label>Cleanliness Level</Label>
                <Select value={filters.cleanliness} onValueChange={(v) => updateFilter('cleanliness', v)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Occupation */}
              <div className="space-y-3">
                <Label>Occupation</Label>
                <Select value={filters.occupation} onValueChange={(v) => updateFilter('occupation', v)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="professional">Working Professional</SelectItem>
                    <SelectItem value="freelancer">Freelancer</SelectItem>
                    <SelectItem value="entrepreneur">Entrepreneur</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Smoking Preference */}
              <div className="space-y-3">
                <Label>Smoking Preference</Label>
                <Select value={filters.smoking} onValueChange={(v) => updateFilter('smoking', v)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    <SelectItem value="non-smoker">Non-Smoker</SelectItem>
                    <SelectItem value="smoker">Smoker</SelectItem>
                    <SelectItem value="occasional">Occasional</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Pet Friendly Toggle */}
              <div className="flex items-center justify-between bg-muted/50 rounded-xl p-4">
                <Label htmlFor="pet-friendly">Pet Friendly</Label>
                <Switch
                  id="pet-friendly"
                  checked={filters.petFriendly}
                  onCheckedChange={(v) => updateFilter('petFriendly', v)}
                />
              </div>
            </div>

            {/* Lifestyle Tags */}
            <div className="mt-6">
              <Label className="mb-3 block">Lifestyle Tags</Label>
              <div className="flex flex-wrap gap-2">
                {lifestyleTagOptions.map((tag) => (
                  <Badge
                    key={tag}
                    variant={filters.selectedTags.includes(tag) ? 'default' : 'outline'}
                    className={`cursor-pointer rounded-full px-4 py-2 transition-all duration-300 hover-lift ${
                      filters.selectedTags.includes(tag)
                        ? 'gradient-primary text-primary-foreground shadow-soft'
                        : 'hover:bg-accent'
                    }`}
                    onClick={() => toggleTag(tag)}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
