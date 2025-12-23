export interface User {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'other';
  age: number;
  occupation: string;
  nature: 'introvert' | 'extrovert' | 'mixed';
  about: string;
  preferredLocation: string;
  preferredBhk: string;
  budgetMin: number;
  budgetMax: number;
  distanceFromCenter: number;
  avatar: string;
  lifestyleTags: string[];
  matchScore?: number;
  smoking: boolean;
  petFriendly: boolean;
  cleanliness: 'high' | 'medium' | 'low';
}

export interface FlatListing {
  id: string;
  images: string[];
  rent: number;
  deposit: number;
  bhkType: string;
  amenities: string[];
  locality: string;
  address: string;
  ownerName: string;
  ownerAvatar: string;
  description: string;
  available: boolean;
  petFriendly: boolean;
}

export const lifestyleTagOptions = [
  'Vegan',
  'Vegetarian',
  'Work From Home',
  'Party Friendly',
  'Night Owl',
  'Early Riser',
  'Gym Freak',
  'Book Lover',
  'Smoker',
  'Non-Smoker',
  'Pet Owner',
  'Music Lover',
  'Gamer',
  'Foodie',
  'Minimalist',
];

export const cities = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Ahmedabad',
];

export const bhkOptions = ['1 BHK', '2 BHK', '3 BHK', '4+ BHK'];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    gender: 'female',
    age: 26,
    occupation: 'Software Engineer',
    nature: 'introvert',
    about: 'Quiet professional who loves reading and cooking. Looking for a peaceful living environment.',
    preferredLocation: 'Koramangala, Bangalore',
    preferredBhk: '2 BHK',
    budgetMin: 12000,
    budgetMax: 18000,
    distanceFromCenter: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    lifestyleTags: ['Vegetarian', 'Book Lover', 'Early Riser', 'Non-Smoker', 'Work From Home'],
    matchScore: 92,
    smoking: false,
    petFriendly: true,
    cleanliness: 'high',
  },
  {
    id: '2',
    name: 'Rahul Verma',
    gender: 'male',
    age: 28,
    occupation: 'Product Manager',
    nature: 'extrovert',
    about: 'Fun-loving guy who enjoys weekend parties and sports. Clean and responsible.',
    preferredLocation: 'Indiranagar, Bangalore',
    preferredBhk: '3 BHK',
    budgetMin: 15000,
    budgetMax: 22000,
    distanceFromCenter: 3,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    lifestyleTags: ['Party Friendly', 'Gym Freak', 'Foodie', 'Non-Smoker'],
    matchScore: 78,
    smoking: false,
    petFriendly: false,
    cleanliness: 'medium',
  },
  {
    id: '3',
    name: 'Ananya Patel',
    gender: 'female',
    age: 24,
    occupation: 'Graphic Designer',
    nature: 'mixed',
    about: 'Creative soul who balances work and social life. Love pets and music.',
    preferredLocation: 'HSR Layout, Bangalore',
    preferredBhk: '2 BHK',
    budgetMin: 10000,
    budgetMax: 16000,
    distanceFromCenter: 7,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    lifestyleTags: ['Pet Owner', 'Music Lover', 'Night Owl', 'Vegan'],
    matchScore: 85,
    smoking: false,
    petFriendly: true,
    cleanliness: 'high',
  },
  {
    id: '4',
    name: 'Arjun Reddy',
    gender: 'male',
    age: 30,
    occupation: 'Data Scientist',
    nature: 'introvert',
    about: 'Tech enthusiast who prefers quiet evenings. Neat freak looking for similar roommates.',
    preferredLocation: 'Whitefield, Bangalore',
    preferredBhk: '2 BHK',
    budgetMin: 14000,
    budgetMax: 20000,
    distanceFromCenter: 10,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    lifestyleTags: ['Gamer', 'Minimalist', 'Non-Smoker', 'Early Riser'],
    matchScore: 65,
    smoking: false,
    petFriendly: false,
    cleanliness: 'high',
  },
  {
    id: '5',
    name: 'Sneha Iyer',
    gender: 'female',
    age: 27,
    occupation: 'Marketing Executive',
    nature: 'extrovert',
    about: 'Social butterfly who loves hosting dinners. Always up for adventure!',
    preferredLocation: 'Marathahalli, Bangalore',
    preferredBhk: '3 BHK',
    budgetMin: 12000,
    budgetMax: 18000,
    distanceFromCenter: 8,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
    lifestyleTags: ['Foodie', 'Party Friendly', 'Work From Home', 'Pet Owner'],
    matchScore: 88,
    smoking: false,
    petFriendly: true,
    cleanliness: 'medium',
  },
  {
    id: '6',
    name: 'Vikram Singh',
    gender: 'male',
    age: 29,
    occupation: 'Startup Founder',
    nature: 'mixed',
    about: 'Entrepreneur with flexible schedule. Looking for motivated and clean roommates.',
    preferredLocation: 'Electronic City, Bangalore',
    preferredBhk: '2 BHK',
    budgetMin: 16000,
    budgetMax: 24000,
    distanceFromCenter: 12,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    lifestyleTags: ['Work From Home', 'Gym Freak', 'Minimalist', 'Early Riser'],
    matchScore: 72,
    smoking: false,
    petFriendly: true,
    cleanliness: 'high',
  },
];

export const mockFlatListings: FlatListing[] = [
  {
    id: '1',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&h=300&fit=crop',
    ],
    rent: 15000,
    deposit: 45000,
    bhkType: '2 BHK',
    amenities: ['WiFi', 'Parking', 'Balcony', 'Gym', 'Security'],
    locality: 'Koramangala',
    address: '4th Block, Koramangala, Bangalore',
    ownerName: 'Ramesh Kumar',
    ownerAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
    description: 'Spacious 2BHK in prime location with all modern amenities. Close to metro and IT parks.',
    available: true,
    petFriendly: true,
  },
  {
    id: '2',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=400&h=300&fit=crop',
    ],
    rent: 22000,
    deposit: 66000,
    bhkType: '3 BHK',
    amenities: ['WiFi', 'Parking', 'Balcony', 'Pool', 'Gym', 'Clubhouse'],
    locality: 'Indiranagar',
    address: '100 Feet Road, Indiranagar, Bangalore',
    ownerName: 'Meera Nair',
    ownerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
    description: 'Premium 3BHK apartment in the heart of Indiranagar. Walking distance to cafes and nightlife.',
    available: true,
    petFriendly: false,
  },
  {
    id: '3',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=400&h=300&fit=crop',
    ],
    rent: 12000,
    deposit: 36000,
    bhkType: '1 BHK',
    amenities: ['WiFi', 'Security', 'Power Backup'],
    locality: 'HSR Layout',
    address: 'Sector 2, HSR Layout, Bangalore',
    ownerName: 'Suresh Babu',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    description: 'Cozy 1BHK perfect for working professionals. Quiet neighborhood with good connectivity.',
    available: true,
    petFriendly: true,
  },
  {
    id: '4',
    images: [
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    ],
    rent: 18000,
    deposit: 54000,
    bhkType: '2 BHK',
    amenities: ['WiFi', 'Parking', 'Balcony', 'Garden', 'Security'],
    locality: 'Whitefield',
    address: 'ITPL Road, Whitefield, Bangalore',
    ownerName: 'Lakshmi Devi',
    ownerAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
    description: 'Modern 2BHK in gated community. Perfect for IT professionals working in Whitefield.',
    available: true,
    petFriendly: true,
  },
];
