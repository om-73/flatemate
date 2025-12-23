import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { flatsAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Building2, MapPin, Users, Edit, Trash2, Loader2, ArrowLeft, Plus } from 'lucide-react';

interface Flat {
    id: number;
    location: string;
    rent: number;
    bhk: number;
    sharing_type: string;
    amenities: string[];
    images: string[];
    description: string;
    availability: boolean;
    created_at: string;
}

const MyListings = () => {
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [flats, setFlats] = useState<Flat[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        fetchMyListings();
    }, [isAuthenticated, navigate]);

    const fetchMyListings = async () => {
        try {
            setIsLoading(true);
            const data = await flatsAPI.getMyFlats();
            setFlats(data);
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to load your listings',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (flatId: number) => {
        if (!confirm('Are you sure you want to delete this listing?')) {
            return;
        }

        try {
            setDeletingId(flatId);
            await flatsAPI.delete(flatId);
            setFlats(flats.filter(f => f.id !== flatId));
            toast({
                title: 'Deleted',
                description: 'Listing deleted successfully',
            });
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to delete listing',
                variant: 'destructive',
            });
        } finally {
            setDeletingId(null);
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

    const activeFlats = flats.filter(f => f.availability);
    const inactiveFlats = flats.filter(f => !f.availability);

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
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-3xl font-bold mb-2">My Listings</h1>
                                <p className="text-muted-foreground">
                                    Manage your flat listings
                                </p>
                            </div>
                            <Button
                                onClick={() => navigate('/create-listing')}
                                className="rounded-xl gradient-primary"
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Create Listing
                            </Button>
                        </div>
                    </div>

                    {/* Tabs */}
                    <Tabs defaultValue="active" className="space-y-6">
                        <TabsList className="grid w-full max-w-md grid-cols-2 rounded-xl">
                            <TabsTrigger value="active" className="rounded-lg">
                                Active ({activeFlats.length})
                            </TabsTrigger>
                            <TabsTrigger value="inactive" className="rounded-lg">
                                Inactive ({inactiveFlats.length})
                            </TabsTrigger>
                        </TabsList>

                        {/* Active Listings */}
                        <TabsContent value="active" className="space-y-4">
                            {activeFlats.length === 0 ? (
                                <Card className="rounded-2xl shadow-card">
                                    <CardContent className="flex flex-col items-center justify-center py-16">
                                        <Building2 className="h-16 w-16 text-muted-foreground mb-4" />
                                        <h3 className="text-xl font-semibold mb-2">No active listings</h3>
                                        <p className="text-muted-foreground">
                                            You haven't created any listings yet
                                        </p>
                                    </CardContent>
                                </Card>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {activeFlats.map((flat) => (
                                        <Card key={flat.id} className="rounded-2xl shadow-card overflow-hidden hover:shadow-lg transition-shadow">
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
                                                        <Building2 className="h-16 w-16 text-primary/30" />
                                                    </div>
                                                )}
                                                <Badge className="absolute top-3 left-3 bg-green-500">
                                                    Active
                                                </Badge>
                                            </div>

                                            <CardHeader>
                                                <CardTitle className="text-xl mb-2">
                                                    {flat.bhk} BHK {flat.sharing_type}
                                                </CardTitle>
                                                <CardDescription className="flex items-center gap-1">
                                                    <MapPin className="h-3 w-3" />
                                                    {flat.location}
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

                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <Users className="h-4 w-4" />
                                                        <span className="capitalize">{flat.sharing_type}</span>
                                                    </div>

                                                    <div className="flex gap-2">
                                                        <Button
                                                            variant="outline"
                                                            className="flex-1 rounded-xl"
                                                            onClick={() => navigate(`/listings/${flat.id}/edit`)}
                                                        >
                                                            <Edit className="h-4 w-4 mr-2" />
                                                            Edit
                                                        </Button>
                                                        <Button
                                                            variant="destructive"
                                                            size="icon"
                                                            className="rounded-xl"
                                                            onClick={() => handleDelete(flat.id)}
                                                            disabled={deletingId === flat.id}
                                                        >
                                                            {deletingId === flat.id ? (
                                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                            ) : (
                                                                <Trash2 className="h-4 w-4" />
                                                            )}
                                                        </Button>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </TabsContent>

                        {/* Inactive Listings */}
                        <TabsContent value="inactive" className="space-y-4">
                            {inactiveFlats.length === 0 ? (
                                <Card className="rounded-2xl shadow-card">
                                    <CardContent className="flex flex-col items-center justify-center py-16">
                                        <Building2 className="h-16 w-16 text-muted-foreground mb-4" />
                                        <h3 className="text-xl font-semibold mb-2">No inactive listings</h3>
                                        <p className="text-muted-foreground">
                                            All your listings are active
                                        </p>
                                    </CardContent>
                                </Card>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {inactiveFlats.map((flat) => (
                                        <Card key={flat.id} className="rounded-2xl shadow-card overflow-hidden opacity-75">
                                            {/* Similar card structure as active, but with "Inactive" badge */}
                                            <div className="relative h-48 bg-gradient-to-br from-muted/20 to-muted/5">
                                                {flat.images && flat.images.length > 0 ? (
                                                    <img
                                                        src={flat.images[0]}
                                                        alt={flat.location}
                                                        className="w-full h-full object-cover grayscale"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <Building2 className="h-16 w-16 text-muted-foreground/30" />
                                                    </div>
                                                )}
                                                <Badge className="absolute top-3 left-3 bg-muted">
                                                    Inactive
                                                </Badge>
                                            </div>

                                            <CardHeader>
                                                <CardTitle className="text-xl mb-2">
                                                    {flat.bhk} BHK {flat.sharing_type}
                                                </CardTitle>
                                                <CardDescription className="flex items-center gap-1">
                                                    <MapPin className="h-3 w-3" />
                                                    {flat.location}
                                                </CardDescription>
                                            </CardHeader>

                                            <CardContent>
                                                <div className="space-y-3">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-2xl font-bold text-muted-foreground">
                                                            ₹{flat.rent.toLocaleString()}
                                                        </span>
                                                        <span className="text-sm text-muted-foreground">/month</span>
                                                    </div>

                                                    <div className="flex gap-2">
                                                        <Button
                                                            variant="outline"
                                                            className="flex-1 rounded-xl"
                                                            onClick={() => navigate(`/listings/${flat.id}/edit`)}
                                                        >
                                                            <Edit className="h-4 w-4 mr-2" />
                                                            Edit
                                                        </Button>
                                                        <Button
                                                            variant="destructive"
                                                            size="icon"
                                                            className="rounded-xl"
                                                            onClick={() => handleDelete(flat.id)}
                                                            disabled={deletingId === flat.id}
                                                        >
                                                            {deletingId === flat.id ? (
                                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                            ) : (
                                                                <Trash2 className="h-4 w-4" />
                                                            )}
                                                        </Button>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </TabsContent>
                    </Tabs>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default MyListings;
