import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Flatmates from "./pages/Flatmates";
import Listings from "./pages/Listings";
import Messages from "./pages/Messages";
import UserProfile from "./pages/UserProfile";
import SavedFlats from "./pages/SavedFlats";
import MyListings from "./pages/MyListings";
import CreateListing from "./pages/CreateListing";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/flatmates" element={<Flatmates />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/saved-flats" element={<SavedFlats />} />
            <Route path="/my-listings" element={<MyListings />} />
            <Route path="/create-listing" element={<CreateListing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
