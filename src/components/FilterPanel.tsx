import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Filter, X } from 'lucide-react';

export interface FilterState {
    // Property
    bhk: string;
    sharingType: string;
    furnishedStatus: string;

    // Budget
    budgetRange: [number, number];

    // Gender
    genderPreference: string;

    // Food/Lifestyle
    foodPreference: string;
    smokingAllowed: boolean;
    alcoholAllowed: boolean;
    petsAllowed: boolean;

    // Profession
    profession: string;

    // Amenities
    amenities: string[];

    // Occupancy
    maxOccupants: string;

    // Other
    verifiedOnly: boolean;
    availableImmediately: boolean;
}

interface FilterPanelProps {
    filters: FilterState;
    onFiltersChange: (filters: FilterState) => void;
    onClearFilters: () => void;
}

const AMENITIES_LIST = [
    'WiFi',
    'AC',
    'Parking',
    'Furnished',
    'Washing Machine',
    'Balcony',
    'Gym',
    'Security',
];

export function FilterPanel({ filters, onFiltersChange, onClearFilters }: FilterPanelProps) {
    const updateFilter = (key: keyof FilterState, value: any) => {
        onFiltersChange({ ...filters, [key]: value });
    };

    const toggleAmenity = (amenity: string) => {
        const newAmenities = filters.amenities.includes(amenity)
            ? filters.amenities.filter((a) => a !== amenity)
            : [...filters.amenities, amenity];
        updateFilter('amenities', newAmenities);
    };

    const activeFilterCount = Object.entries(filters).filter(([key, value]) => {
        if (key === 'budgetRange') return value[0] > 0 || value[1] < 100000;
        if (key === 'amenities') return (value as string[]).length > 0;
        if (typeof value === 'boolean') return value;
        return value && value !== 'all' && value !== '';
    }).length;

    return (
        <Card className="rounded-2xl shadow-card border-primary/10">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <Filter className="h-5 w-5 text-primary" />
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="text-sm font-normal text-muted-foreground">
                                    ({activeFilterCount} active)
                                </span>
                            )}
                        </CardTitle>
                        <CardDescription>Refine your search with detailed filters</CardDescription>
                    </div>
                    {activeFilterCount > 0 && (
                        <Button
                            onClick={onClearFilters}
                            variant="ghost"
                            size="sm"
                            className="rounded-xl"
                        >
                            <X className="h-4 w-4 mr-1" />
                            Clear All
                        </Button>
                    )}
                </div>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* Property Type */}
                <div className="space-y-4">
                    <h3 className="font-semibold text-sm">Property Type</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label className="text-xs">BHK Type</Label>
                            <Select value={filters.bhk} onValueChange={(value) => updateFilter('bhk', value)}>
                                <SelectTrigger className="rounded-xl">
                                    <SelectValue placeholder="Any BHK" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl">
                                    <SelectItem value="all">Any BHK</SelectItem>
                                    <SelectItem value="1">1 BHK</SelectItem>
                                    <SelectItem value="2">2 BHK</SelectItem>
                                    <SelectItem value="3">3 BHK</SelectItem>
                                    <SelectItem value="4">4+ BHK</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs">Sharing Type</Label>
                            <Select value={filters.sharingType} onValueChange={(value) => updateFilter('sharingType', value)}>
                                <SelectTrigger className="rounded-xl">
                                    <SelectValue placeholder="Any Type" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl">
                                    <SelectItem value="all">Any Type</SelectItem>
                                    <SelectItem value="shared">Shared</SelectItem>
                                    <SelectItem value="private">Private</SelectItem>
                                    <SelectItem value="entire">Entire Flat</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs">Furnished Status</Label>
                            <Select value={filters.furnishedStatus} onValueChange={(value) => updateFilter('furnishedStatus', value)}>
                                <SelectTrigger className="rounded-xl">
                                    <SelectValue placeholder="Any" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl">
                                    <SelectItem value="all">Any</SelectItem>
                                    <SelectItem value="furnished">Furnished</SelectItem>
                                    <SelectItem value="semi-furnished">Semi-Furnished</SelectItem>
                                    <SelectItem value="unfurnished">Unfurnished</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>

                {/* Budget Range */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <Label className="text-sm font-semibold">Budget Range</Label>
                        <span className="text-sm text-muted-foreground">
                            ₹{filters.budgetRange[0].toLocaleString()} - ₹{filters.budgetRange[1].toLocaleString()}
                        </span>
                    </div>
                    <Slider
                        value={filters.budgetRange}
                        onValueChange={(value) => updateFilter('budgetRange', value as [number, number])}
                        min={0}
                        max={100000}
                        step={1000}
                        className="w-full"
                    />
                </div>

                {/* Gender Preference */}
                <div className="space-y-2">
                    <Label className="text-sm font-semibold">Gender Preference</Label>
                    <Select value={filters.genderPreference} onValueChange={(value) => updateFilter('genderPreference', value)}>
                        <SelectTrigger className="rounded-xl">
                            <SelectValue placeholder="Any Gender" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                            <SelectItem value="all">Any Gender</SelectItem>
                            <SelectItem value="male">Male Only</SelectItem>
                            <SelectItem value="female">Female Only</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Food & Lifestyle */}
                <div className="space-y-4">
                    <h3 className="font-semibold text-sm">Food & Lifestyle</h3>

                    <div className="space-y-2">
                        <Label className="text-xs">Food Preference</Label>
                        <Select value={filters.foodPreference} onValueChange={(value) => updateFilter('foodPreference', value)}>
                            <SelectTrigger className="rounded-xl">
                                <SelectValue placeholder="Any" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                                <SelectItem value="all">Any</SelectItem>
                                <SelectItem value="veg">Veg Only</SelectItem>
                                <SelectItem value="non-veg">Non-Veg Friendly</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="smoking"
                                checked={filters.smokingAllowed}
                                onCheckedChange={(checked) => updateFilter('smokingAllowed', checked)}
                            />
                            <label htmlFor="smoking" className="text-sm cursor-pointer">
                                Smoking Allowed
                            </label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="alcohol"
                                checked={filters.alcoholAllowed}
                                onCheckedChange={(checked) => updateFilter('alcoholAllowed', checked)}
                            />
                            <label htmlFor="alcohol" className="text-sm cursor-pointer">
                                Alcohol Allowed
                            </label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="pets"
                                checked={filters.petsAllowed}
                                onCheckedChange={(checked) => updateFilter('petsAllowed', checked)}
                            />
                            <label htmlFor="pets" className="text-sm cursor-pointer">
                                Pets Allowed
                            </label>
                        </div>
                    </div>
                </div>

                {/* Profession */}
                <div className="space-y-2">
                    <Label className="text-sm font-semibold">Preferred Profession</Label>
                    <Select value={filters.profession} onValueChange={(value) => updateFilter('profession', value)}>
                        <SelectTrigger className="rounded-xl">
                            <SelectValue placeholder="Any" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                            <SelectItem value="all">Any</SelectItem>
                            <SelectItem value="student">Students</SelectItem>
                            <SelectItem value="professional">Working Professionals</SelectItem>
                            <SelectItem value="remote">Remote Workers</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Amenities */}
                <div className="space-y-3">
                    <Label className="text-sm font-semibold">Amenities</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {AMENITIES_LIST.map((amenity) => (
                            <div key={amenity} className="flex items-center space-x-2">
                                <Checkbox
                                    id={amenity}
                                    checked={filters.amenities.includes(amenity)}
                                    onCheckedChange={() => toggleAmenity(amenity)}
                                />
                                <label htmlFor={amenity} className="text-sm cursor-pointer">
                                    {amenity}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Max Occupants */}
                <div className="space-y-2">
                    <Label className="text-sm font-semibold">Max Occupants</Label>
                    <Select value={filters.maxOccupants} onValueChange={(value) => updateFilter('maxOccupants', value)}>
                        <SelectTrigger className="rounded-xl">
                            <SelectValue placeholder="Any" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                            <SelectItem value="all">Any</SelectItem>
                            <SelectItem value="1">1 Person</SelectItem>
                            <SelectItem value="2">2 People</SelectItem>
                            <SelectItem value="3">3 People</SelectItem>
                            <SelectItem value="4">4 People</SelectItem>
                            <SelectItem value="5">5+ People</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Other Preferences */}
                <div className="space-y-3">
                    <Label className="text-sm font-semibold">Other Preferences</Label>
                    <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="verified"
                                checked={filters.verifiedOnly}
                                onCheckedChange={(checked) => updateFilter('verifiedOnly', checked)}
                            />
                            <label htmlFor="verified" className="text-sm cursor-pointer">
                                Verified Profiles Only
                            </label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="available"
                                checked={filters.availableImmediately}
                                onCheckedChange={(checked) => updateFilter('availableImmediately', checked)}
                            />
                            <label htmlFor="available" className="text-sm cursor-pointer">
                                Available Immediately
                            </label>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
