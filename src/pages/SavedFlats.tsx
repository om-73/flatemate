import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { savedFlatsAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Heart, MapPin, Home, Users, Trash2, Loader2, ArrowLeft } from 'lucide-react';

interface SavedFlat {
    id: number;
    created_at: string;
    flat: {
        id: number;
        location: string;
        rent: number;
        bhk: number;
        sharing_type: string;
        amenities: string[];
        images: string[];
        description: string;
        availability: boolean;
    };
}

const SavedFlats = () => {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [savedFlats, setSavedFlats] = useState<SavedFlat[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [removingId, setRemovingId] = useState<number | null>(null);

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        fetchSavedFlats();
    }, [isAuthenticated, navigate]);

    const fetchSavedFlats = async () => {
        try {
            setIsLoading(true);
            const data = await savedFlatsAPI.getAll();
            setSavedFlats(data);
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to load saved flats',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleRemove = async (flatId: number) => {
        try {
            setRemovingId(flatId);
            await savedFlatsAPI.remove(flatId);
            setSavedFlats(savedFlats.filter(sf => sf.flat.id !== flatId));
            toast({
                title: 'Removed',
                description: 'Flat removed from saved list',
            });
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to remove flat',
                variant: 'destructive',
            });
        } finally {
            setRemovingId(null);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1 pt-24 pb-16 flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 pt-24 pb-16 bg-background">
                <div className="container mx-auto px-4 max-w-6xl">
                    {/* Header */}
                    <div className="mb-8">
                        <Button
                            variant="ghost"
                            onClick={() => navigate(-1)}
                            className="mb-4"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back
                        </Button>
                        <h1 className="text-3xl font-bold mb-2">Saved Flats</h1>
                        <p className="text-muted-foreground">
                            Your favorite flats in one place
                        </p>
                    </div>

                    {/* Saved Flats Grid */}
                    {savedFlats.length === 0 ? (
                        <Card className="rounded-2xl shadow-card">
                            <CardContent className="flex flex-col items-center justify-center py-16">
                                <Heart className="h-16 w-16 text-muted-foreground mb-4" />
                                <h3 className="text-xl font-semibold mb-2">No saved flats yet</h3>
                                <p className="text-muted-foreground mb-6">
                                    Start exploring and save your favorite flats
                                </p>
                                <Button onClick={() => navigate('/listings')} className="rounded-xl gradient-primary">
                                    Browse Flats
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {savedFlats.map((savedFlat) => (
                                <Card key={savedFlat.id} className="rounded-2xl shadow-card overflow-hidden hover:shadow-lg transition-shadow">
                                    {/* Image */}
                                    <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5">
                                        {savedFlat.flat.images && savedFlat.flat.images.length > 0 ? (
                                            <img
                                                src={savedFlat.flat.images[0]}
                                                alt={savedFlat.flat.location}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <Home className="h-16 w-16 text-primary/30" />
                                            </div>
                                        )}
                                        <div className="absolute top-3 right-3">
                                            <Button
                                                size="icon"
                                                variant="secondary"
                                                className="rounded-full shadow-lg"
                                                onClick={() => handleRemove(savedFlat.flat.id)}
                                                disabled={removingId === savedFlat.flat.id}
                                            >
                                                {removingId === savedFlat.flat.id ? (
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                ) : (
                                                    <Trash2 className="h-4 w-4" />
                                                )}
                                            </Button>
                                        </div>
                                    </div>

                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <CardTitle className="text-xl mb-2">
                                                    {savedFlat.flat.bhk} BHK {savedFlat.flat.sharing_type}
                                                </CardTitle>
                                                <CardDescription className="flex items-center gap-1">
                                                    <MapPin className="h-3 w-3" />
                                                    {savedFlat.flat.location}
                                                </CardDescription>
                                            </div>
                                        </div>
                                    </CardHeader>

                                    <CardContent>
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-2xl font-bold text-primary">
                                                    ₹{savedFlat.flat.rent.toLocaleString()}
                                                </span>
                                                <span className="text-sm text-muted-foreground">/month</span>
                                            </div>

                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Users className="h-4 w-4" />
                                                <span className="capitalize">{savedFlat.flat.sharing_type}</span>
                                            </div>

                                            {savedFlat.flat.availability && (
                                                <Badge variant="secondary" className="rounded-full">
                                                    Available Now
                                                </Badge>
                                            )}

                                            <Button
                                                className="w-full rounded-xl gradient-primary"
                                                onClick={() => navigate(`/listings/${savedFlat.flat.id}`)}
                                            >
                                                View Details
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default SavedFlats;
