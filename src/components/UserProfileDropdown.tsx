import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, Settings, Heart, Building2, LogOut, CheckCircle2 } from 'lucide-react';

export function UserProfileDropdown() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) return null;

    // Get user initials
    const getInitials = (name: string) => {
        const parts = name.split(' ');
        if (parts.length >= 2) {
            return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className="relative flex items-center gap-2 rounded-xl p-1 hover:bg-accent transition-colors">
                    <div className="relative">
                        <Avatar className="h-9 w-9 border-2 border-primary/20 shadow-soft">
                            <AvatarFallback className="gradient-lavender text-primary-foreground">
                                <User className="h-5 w-5" />
                            </AvatarFallback>
                        </Avatar>
                        {user.verification_status === 'verified' && (
                            <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-0.5">
                                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                            </div>
                        )}
                    </div>
                    <span className="hidden md:block text-sm font-medium">{user.name}</span>
                </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56 glass border-primary/20 shadow-card">
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                        {user.verification_status === 'verified' && (
                            <Badge variant="secondary" className="w-fit mt-1 text-xs">
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Verified
                            </Badge>
                        )}
                        {user.verification_status === 'pending' && (
                            <Badge variant="outline" className="w-fit mt-1 text-xs">
                                Verification Pending
                            </Badge>
                        )}
                    </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator className="bg-primary/10" />

                <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                    <Link to="/profile?tab=settings" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                    <Link to="/saved-flats" className="cursor-pointer">
                        <Heart className="mr-2 h-4 w-4" />
                        <span>Saved Flats</span>
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                    <Link to="/my-listings" className="cursor-pointer">
                        <Building2 className="mr-2 h-4 w-4" />
                        <span>My Listings</span>
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="bg-primary/10" />

                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
