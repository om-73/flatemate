import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { LocationSelector } from '@/components/LocationSelector';
import { Building2, Loader2 } from 'lucide-react';
import { flatsAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

const AMENITIES_LIST = [
    'WiFi',
    'AC',
    'Parking',
    'Washing Machine',
    'Balcony',
    'Gym',
    'Security',
    'Power Backup',
];

const CreateListing = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Basic Details
    const [location, setLocation] = useState('');
    const [city, setCity] = useState('');
    const [area, setArea] = useState('');
    const [rent, setRent] = useState('');
    const [bhk, setBhk] = useState('');
    const [sharingType, setSharingType] = useState('');
    const [description, setDescription] = useState('');

    // Property Details
    const [furnishedStatus, setFurnishedStatus] = useState('');
    const [maxOccupants, setMaxOccupants] = useState('');
    const [currentOccupants, setCurrentOccupants] = useState('');

    // Preferences
    const [genderPreference, setGenderPreference] = useState('');
    const [foodPreference, setFoodPreference] = useState('');
    const [profession, setProfession] = useState('');

    // Lifestyle
    const [smokingAllowed, setSmokingAllowed] = useState(false);
    const [alcoholAllowed, setAlcoholAllowed] = useState(false);
    const [petsAllowed, setPetsAllowed] = useState(false);

    // Amenities
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

    // Availability
    const [availability, setAvailability] = useState(true);
    const [availableFrom, setAvailableFrom] = useState('');

    const toggleAmenity = (amenity: string) => {
        setSelectedAmenities(prev =>
            prev.includes(amenity)
                ? prev.filter(a => a !== amenity)
                : [...prev, amenity]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!location || !city || !rent || !bhk || !sharingType) {
            toast({
                title: 'Missing Fields',
                description: 'Please fill in all required fields',
                variant: 'destructive',
            });
            return;
        }

        try {
            setIsSubmitting(true);

            const listingData = {
                location,
                city,
                area: area || null,
                rent: parseFloat(rent),
                bhk: parseInt(bhk),
                sharing_type: sharingType,
                description: description || null,
                amenities: selectedAmenities,
                availability,

                // New fields
                gender_preference: genderPreference || 'any',
                food_preference: foodPreference || 'any',
                smoking_allowed: smokingAllowed,
                alcohol_allowed: alcoholAllowed,
                pets_allowed: petsAllowed,
                preferred_profession: profession ? [profession] : [],
                furnished_status: furnishedStatus || null,
                max_occupants: maxOccupants ? parseInt(maxOccupants) : null,
                current_occupants: currentOccupants ? parseInt(currentOccupants) : 0,
                available_from: availableFrom || null,
            };

            await flatsAPI.create(listingData);

            toast({
                title: 'Success!',
                description: 'Your flat listing has been created',
            });

            navigate('/my-listings');
        } catch (error: any) {
            toast({
                title: 'Error',
                description: error.response?.data?.detail || 'Failed to create listing',
                variant: 'destructive',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 pt-24 pb-16 bg-background">
                <div className="container mx-auto px-4 max-w-4xl">
                    {/* Page Header */}
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-soft">
                                <Building2 className="h-6 w-6 text-primary-foreground" />
                            </div>
                            <h1 className="text-3xl font-bold">Create Flat Listing</h1>
                        </div>
                        <p className="text-muted-foreground">
                            Fill in the details to list your flat and find the perfect flatmate
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Basic Details */}
                        <Card className="rounded-2xl shadow-card">
                            <CardHeader>
                                <CardTitle>Basic Details</CardTitle>
                                <CardDescription>Essential information about your flat</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="location">Full Address *</Label>
                                    <Input
                                        id="location"
                                        placeholder="e.g., 123 Main Street, Apartment 4B"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        required
                                        className="rounded-xl"
                                    />
                                </div>

                                <LocationSelector
                                    city={city}
                                    area={area}
                                    onCityChange={setCity}
                                    onAreaChange={setArea}
                                />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="rent">Monthly Rent (₹) *</Label>
                                        <Input
                                            id="rent"
                                            type="number"
                                            placeholder="e.g., 25000"
                                            value={rent}
                                            onChange={(e) => setRent(e.target.value)}
                                            required
                                            className="rounded-xl"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="bhk">BHK Type *</Label>
                                        <Select value={bhk} onValueChange={setBhk} required>
                                            <SelectTrigger className="rounded-xl">
                                                <SelectValue placeholder="Select BHK" />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl">
                                                <SelectItem value="1">1 BHK</SelectItem>
                                                <SelectItem value="2">2 BHK</SelectItem>
                                                <SelectItem value="3">3 BHK</SelectItem>
                                                <SelectItem value="4">4+ BHK</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="sharingType">Sharing Type *</Label>
                                    <Select value={sharingType} onValueChange={setSharingType} required>
                                        <SelectTrigger className="rounded-xl">
                                            <SelectValue placeholder="Select sharing type" />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            <SelectItem value="shared">Shared Room</SelectItem>
                                            <SelectItem value="private">Private Room</SelectItem>
                                            <SelectItem value="entire">Entire Flat</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        placeholder="Describe your flat, nearby amenities, house rules, etc."
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        rows={4}
                                        className="rounded-xl"
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Property Details */}
                        <Card className="rounded-2xl shadow-card">
                            <CardHeader>
                                <CardTitle>Property Details</CardTitle>
                                <CardDescription>Additional property information</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="furnishedStatus">Furnished Status</Label>
                                        <Select value={furnishedStatus} onValueChange={setFurnishedStatus}>
                                            <SelectTrigger className="rounded-xl">
                                                <SelectValue placeholder="Select" />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl">
                                                <SelectItem value="furnished">Furnished</SelectItem>
                                                <SelectItem value="semi-furnished">Semi-Furnished</SelectItem>
                                                <SelectItem value="unfurnished">Unfurnished</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="maxOccupants">Max Occupants</Label>
                                        <Input
                                            id="maxOccupants"
                                            type="number"
                                            placeholder="e.g., 3"
                                            value={maxOccupants}
                                            onChange={(e) => setMaxOccupants(e.target.value)}
                                            className="rounded-xl"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="currentOccupants">Current Occupants</Label>
                                        <Input
                                            id="currentOccupants"
                                            type="number"
                                            placeholder="e.g., 1"
                                            value={currentOccupants}
                                            onChange={(e) => setCurrentOccupants(e.target.value)}
                                            className="rounded-xl"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="availableFrom">Available From</Label>
                                    <Input
                                        id="availableFrom"
                                        type="date"
                                        value={availableFrom}
                                        onChange={(e) => setAvailableFrom(e.target.value)}
                                        className="rounded-xl"
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Preferences */}
                        <Card className="rounded-2xl shadow-card">
                            <CardHeader>
                                <CardTitle>Flatmate Preferences</CardTitle>
                                <CardDescription>Who are you looking for?</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="genderPreference">Gender Preference</Label>
                                        <Select value={genderPreference} onValueChange={setGenderPreference}>
                                            <SelectTrigger className="rounded-xl">
                                                <SelectValue placeholder="Any" />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl">
                                                <SelectItem value="any">Any Gender</SelectItem>
                                                <SelectItem value="male">Male Only</SelectItem>
                                                <SelectItem value="female">Female Only</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="foodPreference">Food Preference</Label>
                                        <Select value={foodPreference} onValueChange={setFoodPreference}>
                                            <SelectTrigger className="rounded-xl">
                                                <SelectValue placeholder="Any" />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl">
                                                <SelectItem value="any">Any</SelectItem>
                                                <SelectItem value="veg">Veg Only</SelectItem>
                                                <SelectItem value="non-veg">Non-Veg Friendly</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="profession">Preferred Profession</Label>
                                        <Select value={profession} onValueChange={setProfession}>
                                            <SelectTrigger className="rounded-xl">
                                                <SelectValue placeholder="Any" />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl">
                                                <SelectItem value="student">Students</SelectItem>
                                                <SelectItem value="professional">Working Professionals</SelectItem>
                                                <SelectItem value="remote">Remote Workers</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Lifestyle */}
                        <Card className="rounded-2xl shadow-card">
                            <CardHeader>
                                <CardTitle>Lifestyle & House Rules</CardTitle>
                                <CardDescription>What's allowed in your flat?</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="smoking"
                                            checked={smokingAllowed}
                                            onCheckedChange={(checked) => setSmokingAllowed(checked as boolean)}
                                        />
                                        <label htmlFor="smoking" className="text-sm cursor-pointer">
                                            Smoking Allowed
                                        </label>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="alcohol"
                                            checked={alcoholAllowed}
                                            onCheckedChange={(checked) => setAlcoholAllowed(checked as boolean)}
                                        />
                                        <label htmlFor="alcohol" className="text-sm cursor-pointer">
                                            Alcohol Allowed
                                        </label>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="pets"
                                            checked={petsAllowed}
                                            onCheckedChange={(checked) => setPetsAllowed(checked as boolean)}
                                        />
                                        <label htmlFor="pets" className="text-sm cursor-pointer">
                                            Pets Allowed
                                        </label>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Amenities */}
                        <Card className="rounded-2xl shadow-card">
                            <CardHeader>
                                <CardTitle>Amenities</CardTitle>
                                <CardDescription>Select all available amenities</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {AMENITIES_LIST.map((amenity) => (
                                        <div key={amenity} className="flex items-center space-x-2">
                                            <Checkbox
                                                id={amenity}
                                                checked={selectedAmenities.includes(amenity)}
                                                onCheckedChange={() => toggleAmenity(amenity)}
                                            />
                                            <label htmlFor={amenity} className="text-sm cursor-pointer">
                                                {amenity}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Availability */}
                        <Card className="rounded-2xl shadow-card">
                            <CardHeader>
                                <CardTitle>Availability Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="availability"
                                        checked={availability}
                                        onCheckedChange={(checked) => setAvailability(checked as boolean)}
                                    />
                                    <label htmlFor="availability" className="text-sm cursor-pointer">
                                        Currently Available for Rent
                                    </label>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Submit Button */}
                        <div className="flex gap-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate('/my-listings')}
                                className="rounded-xl flex-1"
                                disabled={isSubmitting}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="rounded-xl gradient-primary flex-1"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Creating...
                                    </>
                                ) : (
                                    'Create Listing'
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CreateListing;
