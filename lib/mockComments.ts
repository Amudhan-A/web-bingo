export type Comment = {
  id: string
  restaurantId: string
  author: {
    name: string
  }
  content: string
  createdAt: string
  replies: Comment[]
}
export const comments: Comment[] = [
  {
    id: "c1",
    restaurantId: "1",
    author: { name: "Ananya" },
    content: "Loved the ambience and coffee. Very calm place.",
    createdAt: "2026-01-18T10:30:00Z",
    replies: [
      {
        id: "c1-r1",
        restaurantId: "1",
        author: { name: "Rahul" },
        content: "Totally agree. Their cold brew is amazing.",
        createdAt: "2026-01-18T11:00:00Z",
        replies: [],
      },
      {
        id: "c1-r2",
        restaurantId: "1",
        author: { name: "Cafe Aurora (Owner)" },
        content: "Thanks a lot! Hope to see you again 😊",
        createdAt: "2026-01-18T12:15:00Z",
        replies: [],
      },
    ],
  },
  {
    id: "c2",
    restaurantId: "1",
    author: { name: "Vikram" },
    content: "Good food but a bit pricey.",
    createdAt: "2026-01-19T09:10:00Z",
    replies: [],
  },
  {
    id: "c3",
    restaurantId: "2",
    author: { name: "Meera" },
    content: "Pure veg fine dining done right.",
    createdAt: "2026-01-17T19:45:00Z",
    replies: [
      {
        id: "c3-r1",
        restaurantId: "2",
        author: { name: "Arjun" },
        content: "How was the portion size?",
        createdAt: "2026-01-17T20:10:00Z",
        replies: [
          {
            id: "c3-r1-r1",
            restaurantId: "2",
            author: { name: "Meera" },
            content: "Pretty filling, actually.",
            createdAt: "2026-01-17T20:30:00Z",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: "c4",
    restaurantId: "3",
    author: { name: "Sanjay" },
    content: "Burgers are decent for the price.",
    createdAt: "2026-01-20T14:05:00Z",
    replies: [
      {
        id: "c4-r1",
        restaurantId: "3",
        author: { name: "Neha" },
        content: "Do they have good veg options?",
        createdAt: "2026-01-20T14:40:00Z",
        replies: [],
      },
    ],
  },
  {
    id: "c5",
    restaurantId: "4",
    author: { name: "Karthik" },
    content: "Authentic flavors, reminds me of Bangkok street food.",
    createdAt: "2026-01-21T18:20:00Z",
    replies: [],
  },
  {
    id: "c6",
    restaurantId: "5",
    author: { name: "Pooja" },
    content: "Great music and classy vibe. Perfect for date nights.",
    createdAt: "2026-01-16T21:00:00Z",
    replies: [
      {
        id: "c6-r1",
        restaurantId: "5",
        author: { name: "Basil & Thyme (Owner)" },
        content: "Glad you enjoyed the evening with us!",
        createdAt: "2026-01-16T21:30:00Z",
        replies: [],
      },
    ],
  },
]
