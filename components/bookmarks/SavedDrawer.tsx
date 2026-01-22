

"use client"

import { Restaurant } from "@/lib/mockRestaurants"

export default function SavedDrawer({
  items,
  onRemove,
}: {
  items: Restaurant[]
  onRemove: (id: string) => void
}) {
  return (
    <aside className="w-72 border-l border-neutral-800 bg-neutral-950 p-4">
      <h2 className="text-lg font-semibold text-neutral-100">
        Saved
      </h2>

      {items.length === 0 && (
        <p className="mt-4 text-sm text-neutral-500">
          No saved restaurants
        </p>
      )}

      <ul className="mt-4 space-y-3">
        {items.map(item => (
          <li
            key={item.id}
            className="flex items-center justify-between text-sm text-neutral-300"
          >
            <span>{item.name}</span>
            <button
              onClick={() => onRemove(item.id)}
              className="text-neutral-500 hover:text-neutral-200"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}