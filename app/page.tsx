"use client"

import { useState } from "react"
import FilterSidebar, { Filters } from "@/components/filters/FilterSidebar"
import BookmarkButton from "@/components/bookmarks/BookmarkButton"
import SavedDrawer from "@/components/bookmarks/SavedDrawer"
import { restaurants, Restaurant } from "@/lib/mockRestaurants"

export default function Page() {
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    rating: null,
    tags: [],
    dateRange: { from: null, to: null },
  })

  const [saved, setSaved] = useState<Restaurant[]>([])

  function toggleSave(item: Restaurant) {
    setSaved(prev =>
      prev.some(r => r.id === item.id)
        ? prev.filter(r => r.id !== item.id)
        : [...prev, item]
    )
  }

  const filteredRestaurants = restaurants.filter(item => {
    const matchCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(item.category)

    const matchRating =
      filters.rating === null ||
      item.rating >= filters.rating

    const matchTags =
      filters.tags.length === 0 ||
      filters.tags.every(tag => item.tags.includes(tag))

    const matchDateFrom =
      !filters.dateRange.from ||
      item.date >= filters.dateRange.from

    const matchDateTo =
      !filters.dateRange.to ||
      item.date <= filters.dateRange.to

    return (
      matchCategory &&
      matchRating &&
      matchTags &&
      matchDateFrom &&
      matchDateTo
    )
  })

  return (
    <div className="flex min-h-screen bg-neutral-950 text-neutral-100">
      {/* Sidebar */}
      <FilterSidebar onChange={setFilters} />

      {/* Main content */}
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-semibold">
          Restaurants
        </h1>

        {filteredRestaurants.length === 0 && (
          <p className="mt-6 text-neutral-400">
            No results found.
          </p>
        )}

        <ul className="mt-6 space-y-4">
          {filteredRestaurants.map(r => (
            <li
              key={r.id}
              className="flex items-center justify-between border border-neutral-800 rounded-lg p-4 bg-neutral-900"
            >
              <div>
                <h3 className="font-medium">{r.name}</h3>
                <p className="text-sm text-neutral-400">
                  {r.category} · ⭐ {r.rating}
                </p>

                <div className="mt-2 flex flex-wrap gap-2">
                  {r.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded bg-neutral-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <BookmarkButton
                active={saved.some(s => s.id === r.id)}
                onToggle={() => toggleSave(r)}
              />
            </li>
          ))}
        </ul>
      </main>

      {/* Saved items drawer */}
      <SavedDrawer
        items={saved}
        onRemove={id =>
          setSaved(prev => prev.filter(r => r.id !== id))
        }
      />
    </div>
  )
}
