export type Restaurant = {
  id: string
  name: string
  category: string
  rating: number
  tags: string[]
  date: string
  description: string
  reactions: {like:number,love:number,laugh:number}
  
}
export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Cafe Aurora",
    category: "Cafe",
    rating: 4,
    tags: ["Vegan", "Outdoor Seating"],
    description:
      "A cozy cafe known for its calm ambience, specialty coffee, and vegan-friendly options. Popular among students and remote workers.",
    date: "2026-01-10",
    reactions: { like: 12, love: 4, laugh: 1 },
  },
  {
    id: "2",
    name: "Spice Route",
    category: "Fine Dining",
    rating: 5,
    tags: ["Pure Veg", "Family Friendly"],
    description:
      "An upscale vegetarian fine dining restaurant serving traditional Indian cuisine with a modern twist.",
    date: "2026-01-08",
    reactions: { like: 8, love: 2, laugh: 0 },
  },
  {
    id: "3",
    name: "Burger Lab",
    category: "Fast Food",
    rating: 3,
    tags: ["Budget Friendly", "Late Night"],
    description:
      "Quick bites and loaded burgers at student-friendly prices. Open late and known for generous portions.",
    date: "2026-01-15",
    reactions: { like: 20, love: 6, laugh: 3 },
  },
  {
    id: "4",
    name: "Green Bowl",
    category: "Healthy",
    rating: 4,
    tags: ["Vegan", "Gluten Free"],
    description:
      "Healthy bowls, salads, and smoothies made with fresh, locally sourced ingredients.",
    date: "2026-01-05",
    reactions: { like: 15, love: 9, laugh: 0 },
  },
  {
    id: "5",
    name: "Midnight Masala",
    category: "Street Food",
    rating: 4,
    tags: ["Street Food", "Late Night"],
    description:
      "Famous for spicy rolls, kathi wraps, and quick street-style meals after midnight.",
    date: "2026-01-18",
    reactions: { like: 25, love: 10, laugh: 2 },
  },
  {
    id: "6",
    name: "Brew Theory",
    category: "Cafe",
    rating: 5,
    tags: ["Specialty Coffee", "Work Friendly"],
    description:
      "Minimalist cafe focused on experimental brews, single-origin beans, and quiet working spaces.",
    date: "2026-01-12",
    reactions: { like: 18, love: 11, laugh: 1 },
  },
  {
    id: "7",
    name: "Tandoor Tales",
    category: "Casual Dining",
    rating: 4,
    tags: ["North Indian", "Family Friendly"],
    description:
      "Comfortable casual dining spot serving classic tandoor dishes and rich gravies.",
    date: "2026-01-07",
    reactions: { like: 14, love: 5, laugh: 0 },
  },
  {
    id: "8",
    name: "Pasta & Co.",
    category: "Italian",
    rating: 3,
    tags: ["Italian", "Budget Friendly"],
    description:
      "Simple Italian comfort food with generous portions and student-friendly pricing.",
    date: "2026-01-14",
    reactions: { like: 9, love: 2, laugh: 1 },
  },
  {
    id: "9",
    name: "The Wok Stop",
    category: "Asian",
    rating: 4,
    tags: ["Asian", "Quick Bites"],
    description:
      "Fast Asian stir-fries and noodles cooked to order with bold flavors.",
    date: "2026-01-11",
    reactions: { like: 16, love: 6, laugh: 2 },
  },
  {
    id: "10",
    name: "Chaat Junction",
    category: "Street Food",
    rating: 5,
    tags: ["Chaat", "Pure Veg"],
    description:
      "A lively chaat corner offering all-time favorites with fresh ingredients and classic flavors.",
    date: "2026-01-03",
    reactions: { like: 30, love: 14, laugh: 3 },
  },
  {
    id: "11",
    name: "Sushi Harbor",
    category: "Japanese",
    rating: 4,
    tags: ["Japanese", "Seafood"],
    description:
      "Modern Japanese restaurant specializing in sushi rolls, ramen, and light appetizers.",
    date: "2026-01-09",
    reactions: { like: 11, love: 4, laugh: 0 },
  },
  {
    id: "12",
    name: "Daily Dosa",
    category: "South Indian",
    rating: 5,
    tags: ["South Indian", "Pure Veg"],
    description:
      "Reliable spot for crisp dosas, filter coffee, and classic South Indian breakfasts.",
    date: "2026-01-02",
    reactions: { like: 28, love: 12, laugh: 1 },
  },
  {
    id: "13",
    name: "Fire & Stone",
    category: "Pizza",
    rating: 4,
    tags: ["Wood Fired", "Italian"],
    description:
      "Wood-fired pizzas with thin crusts, fresh toppings, and a relaxed dining atmosphere.",
    date: "2026-01-16",
    reactions: { like: 17, love: 7, laugh: 0 },
  },
  {
    id: "14",
    name: "Sweet Cravings",
    category: "Bakery",
    rating: 3,
    tags: ["Desserts", "Cafe"],
    description:
      "A small bakery offering pastries, cakes, and quick dessert bites throughout the day.",
    date: "2026-01-06",
    reactions: { like: 7, love: 3, laugh: 1 },
  },
  {
    id: "15",
    name: "Urban Thali",
    category: "North Indian",
    rating: 4,
    tags: ["Thali", "Pure Veg"],
    description:
      "Modern thali experience featuring rotating regional menus and balanced portions.",
    date: "2026-01-13",
    reactions: { like: 19, love: 8, laugh: 0 },
  },
]