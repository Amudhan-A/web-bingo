export type Restaurant = {
  id: string
  name: string
  category: string
  rating: number
  tags: string[]
  date: string
  
}

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Cafe Aurora",
    category: "Cafe",
    rating: 4,
    tags: ["Vegan", "Outdoor Seating"],
    date: "2025-01-12",
  },
  {
    id: "2",
    name: "Spice Route",
    category: "Fine Dining",
    rating: 5,
    tags: ["Pure Veg"],
    date: "2025-01-08",
  },
  {
    id: "3",
    name: "Burger Lab",
    category: "Fast Food",
    rating: 3,
    tags: ["Budget Friendly"],
    date: "2025-01-15",
  },
]
