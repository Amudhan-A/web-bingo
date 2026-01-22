"use client"

import { useState } from "react"
import FilterSidebar, { Filters } from "@/components/filters/FilterSidebar"
import BookmarkButton from "@/components/bookmarks/BookmarkButton"
import SavedDrawer from "@/components/bookmarks/SavedDrawer"
import { restaurants, Restaurant } from "@/lib/mockRestaurants"
import CommentList from "@/components/comments/CommentList"
import { comments } from "@/lib/mockComments"
import ReactionSidebar from "@/components/reactions/ReactionSidebar"
import Login from "@/components/auth/Login"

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
      <FilterSidebar onChange={setFilters} />

      {/* Main feed */}
      <main className="flex-1 max-w-6xl mx-auto px-12 py-12">
        {/* Page header */}
        <div className="mb-14">
          <h1 className="text-4xl font-semibold tracking-tight">
            Discover places worth your time
          </h1>
          <p className="mt-3 max-w-2xl text-base text-neutral-400 leading-relaxed">
            Curated restaurant discussions powered by community reactions,
            real reviews, and thoughtful filtering.
          </p>
        </div>

        {/* Feed */}
        <section className="space-y-14">
          {filteredRestaurants.map(r => {
            const restaurantComments = comments.filter(
              c => c.restaurantId === r.id
            )

            return (
              <article
                key={r.id}
                className="relative rounded-2xl border border-neutral-800 bg-neutral-900 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
              >
                {/* Accent bar */}
                <div className="absolute left-0 top-6 bottom-6 w-[2px] bg-neutral-700" />

                {/* Header */}
                <div className="pl-10 pr-6 pt-8 flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-medium leading-tight">
                      {r.name}
                    </h2>
                    <p className="mt-1 text-sm text-neutral-400">
                      {r.category} · {r.rating}★
                    </p>
                  </div>

                  <BookmarkButton
                    active={saved.some(s => s.id === r.id)}
                    onToggle={() => toggleSave(r)}
                  />
                </div>

                {/* Meta */}
                <div className="pl-10 pr-6 mt-4 flex items-center justify-between">
                  <span className="text-xs text-neutral-500">
                    Added on {r.date}
                    
                  </span>

                  <ReactionSidebar
                    initialReactions={r.reactions}
                  />
                </div>

                {/* Description */}
                <p className="pl-10 pr-6 mt-5 max-w-3xl text-sm text-neutral-300 leading-relaxed">
                  {r.description}
                </p>

                {/* Tags */}
                <div className="pl-10 pr-6 mt-5 flex flex-wrap gap-2">
                  {r.tags.map(tag => (
                    <span
                      key={tag}
                      className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-400 hover:border-neutral-500 transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-8 border-t border-neutral-800 px-10 py-5 flex justify-between items-center">
                  <button
                    onClick={() => toggleComments(r.id)}
                    className="text-sm text-neutral-400 hover:text-neutral-200 transition"
                  >
                    {openComments[r.id]
                      ? "Hide discussion"
                      : `View discussion (${restaurantComments.length})`}
                  </button>
                </div>

                {/* Comments */}
                {openComments[r.id] && (
                  <div className="px-10 py-6 bg-neutral-950 border-t border-neutral-800">
                    <CommentList
                      comments={restaurantComments}
                    />
                  </div>
                )}
              </article>
            )
          })}
        </section>
      </main>

      <SavedDrawer
        items={saved}
        onRemove={id =>
          setSaved(prev => prev.filter(r => r.id !== id))
        }
      />
    </div>
  )
}