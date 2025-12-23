import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { User, Shield, Settings, Upload, CheckCircle2, Loader2, Mail, Phone, Lock } from 'lucide-react';

const UserProfile = () => {
    const { user, isAuthenticated, updateUser } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        bio: '',
    });

    // Redirect if not authenticated
    if (!isAuthenticated || !user) {
        navigate('/login');
        return null;
    }

    const getInitials = (name: string) => {
        const parts = name.split(' ');
        if (parts.length >= 2) {
            return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            updateUser(formData);
            toast({
                title: 'Profile updated',
                description: 'Your profile has been updated successfully.',
            });
            setIsEditing(false);
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to update profile. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 pt-24 pb-16 bg-background">
                <div className="container mx-auto px-4 max-w-4xl">
                    {/* Profile Header */}
                    <div className="bg-card rounded-2xl shadow-card overflow-hidden mb-6 animate-fade-in">
                        <div className="h-32 gradient-lavender relative" />
                        <div className="px-6 pb-6">
                            <div className="-mt-16 mb-4 flex items-end justify-between">
                                <div className="relative">
                                    <Avatar className="h-32 w-32 ring-4 ring-card shadow-lg">
                                        <AvatarFallback className="gradient-lavender text-primary-foreground text-3xl">
                                            {getInitials(user.name)}
                                        </AvatarFallback>
                                    </Avatar>
                                    {user.verification_status === 'verified' && (
                                        <div className="absolute -bottom-2 -right-2 bg-background rounded-full p-1">
                                            <CheckCircle2 className="h-6 w-6 text-primary" />
                                        </div>
                                    )}
                                </div>
                                {!isEditing && (
                                    <Button onClick={() => setIsEditing(true)} variant="outline" className="rounded-xl">
                                        Edit Profile
                                    </Button>
                                )}
                            </div>

                            <div>
                                <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                                <p className="text-muted-foreground mb-2">{user.email}</p>
                                <div className="flex gap-2">
                                    {user.verification_status === 'verified' && (
                                        <Badge variant="secondary" className="rounded-full">
                                            <CheckCircle2 className="h-3 w-3 mr-1" />
                                            Verified
                                        </Badge>
                                    )}
                                    {user.verification_status === 'pending' && (
                                        <Badge variant="outline" className="rounded-full">
                                            Verification Pending
                                        </Badge>
                                    )}
                                    {user.verification_status === 'unverified' && (
                                        <Badge variant="outline" className="rounded-full text-muted-foreground">
                                            Not Verified
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <Tabs defaultValue="personal" className="space-y-6">
                        <TabsList className="grid w-full grid-cols-3 rounded-xl">
                            <TabsTrigger value="personal" className="rounded-lg">
                                <User className="h-4 w-4 mr-2" />
                                Personal Info
                            </TabsTrigger>
                            <TabsTrigger value="verification" className="rounded-lg">
                                <Shield className="h-4 w-4 mr-2" />
                                Verification
                            </TabsTrigger>
                            <TabsTrigger value="security" className="rounded-lg">
                                <Lock className="h-4 w-4 mr-2" />
                                Security
                            </TabsTrigger>
                        </TabsList>

                        {/* Personal Info Tab */}
                        <TabsContent value="personal" className="space-y-4">
                            <Card className="rounded-2xl shadow-card">
                                <CardHeader>
                                    <CardTitle>Personal Information</CardTitle>
                                    <CardDescription>Update your personal details here</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <Input
                                            id="name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            disabled={!isEditing}
                                            className="rounded-xl"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                disabled={!isEditing}
                                                className="pl-10 rounded-xl"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="phone"
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                disabled={!isEditing}
                                                className="pl-10 rounded-xl"
                                                placeholder="Enter your phone number"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="bio">Bio</Label>
                                        <Textarea
                                            id="bio"
                                            value={formData.bio}
                                            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                            disabled={!isEditing}
                                            className="rounded-xl min-h-[100px]"
                                            placeholder="Tell us about yourself..."
                                        />
                                    </div>

                                    {isEditing && (
                                        <div className="flex gap-3 pt-4">
                                            <Button
                                                onClick={handleSave}
                                                disabled={isSaving}
                                                className="rounded-xl gradient-primary"
                                            >
                                                {isSaving ? (
                                                    <>
                                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                        Saving...
                                                    </>
                                                ) : (
                                                    'Save Changes'
                                                )}
                                            </Button>
                                            <Button
                                                onClick={() => {
                                                    setIsEditing(false);
                                                    setFormData({
                                                        name: user.name,
                                                        email: user.email,
                                                        phone: user.phone || '',
                                                        bio: '',
                                                    });
                                                }}
                                                variant="outline"
                                                className="rounded-xl"
                                            >
                                                Cancel
                                            </Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Verification Tab */}
                        <TabsContent value="verification" className="space-y-4">
                            <Card className="rounded-2xl shadow-card">
                                <CardHeader>
                                    <CardTitle>Account Verification</CardTitle>
                                    <CardDescription>Verify your account to gain trust from other users</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="p-4 bg-muted/50 rounded-xl">
                                        <div className="flex items-start gap-3">
                                            {user.verification_status === 'verified' ? (
                                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                                            ) : (
                                                <Shield className="h-5 w-5 text-muted-foreground mt-0.5" />
                                            )}
                                            <div className="flex-1">
                                                <h3 className="font-semibold mb-1">Verification Status</h3>
                                                <p className="text-sm text-muted-foreground mb-3">
                                                    {user.verification_status === 'verified' && 'Your account is verified!'}
                                                    {user.verification_status === 'pending' && 'Your verification is under review. We\'ll notify you once it\'s approved.'}
                                                    {user.verification_status === 'unverified' && 'Upload a government ID to verify your account.'}
                                                </p>
                                                {user.verification_status === 'unverified' && (
                                                    <Button variant="outline" className="rounded-xl">
                                                        <Upload className="h-4 w-4 mr-2" />
                                                        Upload Document
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <h3 className="font-semibold">Benefits of Verification</h3>
                                        <ul className="space-y-2 text-sm text-muted-foreground">
                                            <li className="flex items-center gap-2">
                                                <CheckCircle2 className="h-4 w-4 text-primary" />
                                                Verified badge on your profile
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <CheckCircle2 className="h-4 w-4 text-primary" />
                                                Increased trust from other users
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <CheckCircle2 className="h-4 w-4 text-primary" />
                                                Priority in search results
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <CheckCircle2 className="h-4 w-4 text-primary" />
                                                Access to verified-only listings
                                            </li>
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Security Tab */}
                        <TabsContent value="security" className="space-y-4">
                            <Card className="rounded-2xl shadow-card">
                                <CardHeader>
                                    <CardTitle>Security Settings</CardTitle>
                                    <CardDescription>Manage your password and security preferences</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="current-password">Current Password</Label>
                                        <Input
                                            id="current-password"
                                            type="password"
                                            className="rounded-xl"
                                            placeholder="Enter current password"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="new-password">New Password</Label>
                                        <Input
                                            id="new-password"
                                            type="password"
                                            className="rounded-xl"
                                            placeholder="Enter new password"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                                        <Input
                                            id="confirm-password"
                                            type="password"
                                            className="rounded-xl"
                                            placeholder="Confirm new password"
                                        />
                                    </div>

                                    <Button className="rounded-xl gradient-primary">
                                        Update Password
                                    </Button>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default UserProfile;
