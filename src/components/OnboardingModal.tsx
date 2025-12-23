import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Upload, User, Mail, Phone, MapPin } from 'lucide-react';
import { cities } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: 'signup' | 'list';
}

const lifestyleOptions = [
  { id: 'smoking', label: 'Smoker' },
  { id: 'vegan', label: 'Vegan/Vegetarian' },
  { id: 'party', label: 'Party Friendly' },
  { id: 'nightowl', label: 'Night Owl' },
  { id: 'petowner', label: 'Pet Owner' },
  { id: 'gym', label: 'Gym Enthusiast' },
];

export function OnboardingModal({ isOpen, onClose, mode = 'signup' }: OnboardingModalProps) {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    area: '',
    gender: '',
    personality: '',
    budget: [15000],
    about: '',
    lifestyle: [] as string[],
    images: [] as File[],
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleLifestyle = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      lifestyle: prev.lifestyle.includes(id)
        ? prev.lifestyle.filter((l) => l !== id)
        : [...prev.lifestyle, id],
    }));
  };

  const handleSubmit = () => {
    toast({
      title: 'Profile Created!',
      description: 'Your profile has been successfully set up.',
    });
    onClose();
  };

  const totalSteps = mode === 'list' ? 3 : 2;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl gradient-text">
            {mode === 'list' ? 'List Your Flat' : 'Create Your Profile'}
          </DialogTitle>
          <DialogDescription>
            Step {step} of {totalSteps}
          </DialogDescription>
        </DialogHeader>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-6">
          <div
            className="h-full gradient-primary transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>

        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className="pl-10 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="pl-10 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="pl-10 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>City</Label>
                <Select
                  value={formData.city}
                  onValueChange={(v) => handleInputChange('city', v)}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select city" />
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

              <div className="space-y-2">
                <Label htmlFor="area">Area</Label>
                <Input
                  id="area"
                  placeholder="Your area"
                  value={formData.area}
                  onChange={(e) => handleInputChange('area', e.target.value)}
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Gender</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(v) => handleInputChange('gender', v)}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Personality</Label>
                <Select
                  value={formData.personality}
                  onValueChange={(v) => handleInputChange('personality', v)}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    <SelectItem value="introvert">Introvert</SelectItem>
                    <SelectItem value="extrovert">Extrovert</SelectItem>
                    <SelectItem value="mixed">Mixed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Preferences & Lifestyle */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-2">
              <Label>Budget Range: ₹{formData.budget[0].toLocaleString()}/month</Label>
              <Slider
                value={formData.budget}
                min={5000}
                max={50000}
                step={1000}
                onValueChange={(v) => handleInputChange('budget', v)}
                className="mt-2"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="about">About Yourself</Label>
              <Textarea
                id="about"
                placeholder="Tell us about yourself, your habits, and what you're looking for..."
                value={formData.about}
                onChange={(e) => handleInputChange('about', e.target.value)}
                className="rounded-xl min-h-[100px]"
              />
            </div>

            <div className="space-y-3">
              <Label>Lifestyle Preferences</Label>
              <div className="grid grid-cols-2 gap-3">
                {lifestyleOptions.map((option) => (
                  <div
                    key={option.id}
                    className={`flex items-center space-x-3 p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                      formData.lifestyle.includes(option.id)
                        ? 'border-primary bg-accent'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => toggleLifestyle(option.id)}
                  >
                    <Checkbox
                      checked={formData.lifestyle.includes(option.id)}
                      onCheckedChange={() => toggleLifestyle(option.id)}
                    />
                    <label className="text-sm cursor-pointer">{option.label}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Image Upload (for listing mode) */}
        {step === 3 && mode === 'list' && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-2">
              <Label>Upload Flat Images</Label>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
                <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground">
                  Drag and drop images here, or click to browse
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  PNG, JPG up to 5MB
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          {step > 1 ? (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              className="rounded-xl"
            >
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < totalSteps ? (
            <Button
              onClick={() => setStep(step + 1)}
              className="rounded-xl gradient-primary shadow-soft hover:shadow-neon transition-all"
            >
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              className="rounded-xl gradient-primary shadow-soft hover:shadow-neon transition-all"
            >
              {mode === 'list' ? 'List My Flat' : 'Create Profile'}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
