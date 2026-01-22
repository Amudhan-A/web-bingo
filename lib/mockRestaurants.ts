export type Restaurant = {
  id: string
  name: string
  category: string
  rating: number
  tags: string[]
  date: string
  description: string
}
export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Cafe Aurora",
    category: "Cafe",
    rating: 4,
    tags: ["Vegan", "Outdoor Seating"],
    date: "2025-01-12",
    description: "A cozy café serving plant-based dishes with a relaxed outdoor vibe.",
  },
  {
    id: "2",
    name: "Spice Route",
    category: "Fine Dining",
    rating: 5,
    tags: ["Pure Veg"],
    date: "2025-01-08",
    description: "Premium vegetarian fine dining inspired by regional Indian flavors.",
  },
  {
    id: "3",
    name: "Burger Lab",
    category: "Fast Food",
    rating: 3,
    tags: ["Budget Friendly"],
    date: "2025-01-15",
    description: "Quick bites and experimental burgers at student-friendly prices.",
  },
  {
    id: "4",
    name: "The Street Wok",
    category: "Street Food",
    rating: 4,
    tags: ["Budget Friendly", "Outdoor Seating"],
    date: "2025-01-18",
    description: "Asian street-style noodles and rice bowls packed with flavor.",
  },
  {
    id: "5",
    name: "Basil & Thyme",
    category: "Fine Dining",
    rating: 5,
    tags: ["Live Music"],
    date: "2025-01-05",
    description: "Elegant dining with curated live music and seasonal menus.",
  },
  {
    id: "6",
    name: "Daily Grind",
    category: "Cafe",
    rating: 3,
    tags: ["Pet Friendly"],
    date: "2025-01-20",
    description: "Casual coffee spot popular among students and remote workers.",
  },
]
