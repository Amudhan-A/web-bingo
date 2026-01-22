"use client"

import { useState } from "react"
import FilterSidebar, { Filters } from "@/components/filters/FilterSidebar"
import BookmarkButton from "@/components/bookmarks/BookmarkButton"
import SavedDrawer from "@/components/bookmarks/SavedDrawer"
import { restaurants, Restaurant } from "@/lib/mockRestaurants"
import CommentList from "@/components/comments/CommentList"
import { comments } from "@/lib/mockComments"

export default function Page() {
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    rating: null,
    tags: [],
    dateRange: { from: null, to: null },
  })

  const [saved, setSaved] = useState<Restaurant[]>([])
  const [openComments, setOpenComments] = useState<Record<string, boolean>>({})

  function toggleSave(item: Restaurant) {
    setSaved(prev =>
      prev.some(r => r.id === item.id)
        ? prev.filter(r => r.id !== item.id)
        : [...prev, item]
    )
  }

  function toggleComments(id: string) {
    setOpenComments(prev => ({
      ...prev,
      [id]: !prev[id],
    }))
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
      <main className="flex-1 p-8 max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold">
          Restaurants
        </h1>

        {filteredRestaurants.map(r => {
          const restaurantComments = comments.filter(
            c => c.restaurantId === r.id
          )

          return (
            <div
              key={r.id}
              className="border border-neutral-800 rounded-lg bg-neutral-900"
            >
              {/* Card body */}
              <div className="p-4 flex justify-between">
                <div className="pr-4">
                  <h3 className="font-medium text-lg">
                    {r.name}
                  </h3>

                  <p className="text-sm text-neutral-400">
                    {r.category} · ⭐ {r.rating}
                  </p>

                  <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
                    {r.description}
                  </p>

                  {/* Tags */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {r.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded bg-neutral-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Comment toggle */}
                  <button
                    onClick={() => toggleComments(r.id)}
                    className="mt-4 text-sm text-blue-400 hover:underline"
                  >
                    {openComments[r.id]
                      ? "Hide comments"
                      : `View comments (${restaurantComments.length})`}
                  </button>
                </div>

                {/* Bookmark */}
                <BookmarkButton
                  active={saved.some(s => s.id === r.id)}
                  onToggle={() => toggleSave(r)}
                />
              </div>

              {/* Comments section */}
              {openComments[r.id] && (
                <div className="border-t border-neutral-800 px-4 py-4 bg-neutral-950">
                  <CommentList comments={restaurantComments} />
                </div>
              )}
            </div>
          )
        })}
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