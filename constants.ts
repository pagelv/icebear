import { Room } from './types';

export const HOTEL_NAME = "The Ice Bear Hotel";

export const MOCK_ROOMS: Room[] = [
  {
    id: 'r1',
    name: "The Garden Verandah",
    description: "Features a private verandah with comfortable seating and blue cushions, overlooking our lush tropical gardens. Perfect for quiet contemplation.",
    price: 68,
    image: "./image2.jpg",
    capacity: 2,
    amenities: ["Garden View", "Private Verandah", "Fan Cooled", "Ensuite Bathroom"]
  },
  {
    id: 'r2',
    name: "The Ocean Bedroom",
    description: "A charming room featuring a traditional four-poster bed with mosquito netting and vibrant Sri Lankan textiles.",
    price: 78,
    image: "./image3.jpg",
    capacity: 2,
    amenities: ["Four-Poster Bed", "Mosquito Net", "Art Collection", "Writing Desk"]
  },
  {
    id: 'r3',
    name: "The Art Suite",
    description: "An eclectic space filled with original artwork and antiques, featuring a relaxing porch with our signature red planter's chair.",
    price: 74,
    image: "./image1.jpg",
    capacity: 3,
    amenities: ["Planter's Chair", "Original Art", "Spacious Layout", "Garden Access"]
  }
];

export const INITIAL_CHAT_MESSAGE = "Welcome to the Ice Bear. I am The Curator. I can tell you about our 50-year history, our eclectic collection of antiques, or help you find the perfect room by the sea.";