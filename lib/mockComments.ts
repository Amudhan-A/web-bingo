export type ReactionType = "like" | "love" | "laugh"

export type Reactions = {
  [key in ReactionType]: number
}

export type Comment = {
  id: string
  restaurantId: string
  author: {
    name: string
  }
  content: string
  createdAt: string
  reactions: Reactions
  replies: Comment[]
}
export const comments: Comment[] = [
  {
    id: "c1",
    restaurantId: "1",
    author: { name: "Ananya" },
    content: "Loved the ambience and coffee. Very calm place.",
    createdAt: "2026-01-18T10:30:00Z",
    reactions: {
      like: 3,
      love: 1,
      laugh: 0,
    },
    replies: [
      {
        id: "c1-r1",
        restaurantId: "1",
        author: { name: "Rahul" },
        content: "Totally agree. Their cold brew is amazing.",
        createdAt: "2026-01-18T11:00:00Z",
        reactions: {
          like: 2,
          love: 0,
          laugh: 1,
        },
        replies: [],
      },
    ],
  },

  // ───────────────── Restaurant 1 ─────────────────
  {
    id: "c2",
    restaurantId: "1",
    author: { name: "Vikram" },
    content: "Nice place to work from, but slightly overpriced.",
    createdAt: "2026-01-19T09:15:00Z",
    reactions: {
      like: 4,
      love: 0,
      laugh: 0,
    },
    replies: [
      {
        id: "c2-r1",
        restaurantId: "1",
        author: { name: "Cafe Aurora (Owner)" },
        content: "Thanks for the feedback! We’re working on student discounts 😊",
        createdAt: "2026-01-19T10:00:00Z",
        reactions: {
          like: 6,
          love: 2,
          laugh: 0,
        },
        replies: [],
      },
    ],
  },

  // ───────────────── Restaurant 2 ─────────────────
  {
    id: "c3",
    restaurantId: "2",
    author: { name: "Meera" },
    content: "Pure veg fine dining done right. Loved the presentation.",
    createdAt: "2026-01-17T19:45:00Z",
    reactions: {
      like: 5,
      love: 3,
      laugh: 0,
    },
    replies: [
      {
        id: "c3-r1",
        restaurantId: "2",
        author: { name: "Arjun" },
        content: "How were the portion sizes?",
        createdAt: "2026-01-17T20:05:00Z",
        reactions: {
          like: 1,
          love: 0,
          laugh: 0,
        },
        replies: [
          {
            id: "c3-r1-r1",
            restaurantId: "2",
            author: { name: "Meera" },
            content: "Pretty filling actually. Worth the price.",
            createdAt: "2026-01-17T20:20:00Z",
            reactions: {
              like: 3,
              love: 1,
              laugh: 0,
            },
            replies: [],
          },
        ],
      },
    ],
  },

  // ───────────────── Restaurant 3 ─────────────────
  {
    id: "c4",
    restaurantId: "3",
    author: { name: "Sanjay" },
    content: "Burgers are decent for the price. Fries could be better.",
    createdAt: "2026-01-20T14:10:00Z",
    reactions: {
      like: 2,
      love: 0,
      laugh: 1,
    },
    replies: [
      {
        id: "c4-r1",
        restaurantId: "3",
        author: { name: "Neha" },
        content: "Agree 😂 fries were kinda soggy when I went.",
        createdAt: "2026-01-20T14:45:00Z",
        reactions: {
          like: 1,
          love: 0,
          laugh: 2,
        },
        replies: [],
      },
    ],
  },

  // ───────────────── Restaurant 4 ─────────────────
  {
    id: "c5",
    restaurantId: "4",
    author: { name: "Karthik" },
    content: "Authentic street-style flavors. Super spicy though!",
    createdAt: "2026-01-21T18:25:00Z",
    reactions: {
      like: 4,
      love: 1,
      laugh: 1,
    },
    replies: [],
  },

  // ───────────────── Restaurant 5 ─────────────────
  {
    id: "c6",
    restaurantId: "5",
    author: { name: "Pooja" },
    content: "Great music and classy vibe. Perfect for date nights.",
    createdAt: "2026-01-16T21:00:00Z",
    reactions: {
      like: 6,
      love: 4,
      laugh: 0,
    },
    replies: [
      {
        id: "c6-r1",
        restaurantId: "5",
        author: { name: "Basil & Thyme (Owner)" },
        content: "Thank you! We’re glad you enjoyed the evening ❤️",
        createdAt: "2026-01-16T21:30:00Z",
        reactions: {
          like: 5,
          love: 3,
          laugh: 0,
        },
        replies: [],
      },
    ],
  },
]
