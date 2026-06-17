export interface Event {
  id: string;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  distance: string;
  price: string;
  rating: number;
  reviews: number;
  image: string;
  featured?: boolean;
  points: number;
}

export interface Category {
  id: string;
  label: string;
  emoji: string;
  color: string;
}

export interface NearbyActivity {
  id: string;
  title: string;
  type: string;
  distance: string;
  attendees: number;
  image: string;
  price: string;
}

export const userLocation = "Lyon, Presqu'île";

export const loyaltyPoints = 1240;
export const loyaltyLevel = "Explorateur";
export const nextReward = 260;

export const categories: Category[] = [
  { id: "1", label: "Musique", emoji: "🎵", color: "#00BFFF" },
  { id: "2", label: "Gastronomie", emoji: "🍽️", color: "#FFA500" },
  { id: "3", label: "Sport", emoji: "⚽", color: "#40E0D0" },
  { id: "4", label: "Art", emoji: "🎨", color: "#DEB887" },
  { id: "5", label: "Nature", emoji: "🌿", color: "#40E0D0" },
  { id: "6", label: "Soirée", emoji: "🌙", color: "#00BFFF" },
];

export const featuredEvents: Event[] = [
  {
    id: "e1",
    title: "Festival Jazz sur les Quais",
    category: "Musique",
    date: "22 juin",
    time: "19h30",
    location: "Quai du Rhône",
    distance: "0,8 km",
    price: "28 €",
    rating: 4.8,
    reviews: 342,
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
    featured: true,
    points: 50,
  },
  {
    id: "e2",
    title: "Marché Gourmand du Vieux Lyon",
    category: "Gastronomie",
    date: "23 juin",
    time: "11h00",
    location: "Place du Change",
    distance: "1,2 km",
    price: "Gratuit",
    rating: 4.6,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    featured: true,
    points: 30,
  },
  {
    id: "e3",
    title: "Yoga au Parc de la Tête d'Or",
    category: "Sport",
    date: "24 juin",
    time: "08h00",
    location: "Parc de la Tête d'Or",
    distance: "2,1 km",
    price: "15 €",
    rating: 4.9,
    reviews: 97,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
    featured: true,
    points: 25,
  },
];

export const nearbyActivities: NearbyActivity[] = [
  {
    id: "a1",
    title: "Exposition Impressionnistes",
    type: "Art & Culture",
    distance: "0,5 km",
    attendees: 128,
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&q=80",
    price: "12 €",
  },
  {
    id: "a2",
    title: "Dégustation de vins locaux",
    type: "Gastronomie",
    distance: "1,0 km",
    attendees: 45,
    image: "https://images.unsplash.com/photo-1510812431400-5740f7e28328?w=400&q=80",
    price: "35 €",
  },
  {
    id: "a3",
    title: "Randonnée urbaine guidée",
    type: "Nature",
    distance: "1,5 km",
    attendees: 22,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80",
    price: "18 €",
  },
  {
    id: "a4",
    title: "Concert acoustique en terrasse",
    type: "Musique",
    distance: "0,3 km",
    attendees: 89,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80",
    price: "22 €",
  },
];

export const navItems = [
  { id: "home", label: "Accueil", icon: "home" },
  { id: "explore", label: "Explorer", icon: "compass" },
  { id: "favorites", label: "Favoris", icon: "heart" },
  { id: "tickets", label: "Billets", icon: "ticket" },
  { id: "profile", label: "Profil", icon: "user" },
];
