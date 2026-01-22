
"use client"

import { useState } from "react"
import FilterSection from "./FilterSection"
import RatingSelector from "./RatingSelector"
import TagSelector from "./TagSelector"

export type Filters = {
  categories: string[]
  rating: number | null
  tags: string[]
  dateRange: {
    from: string | null
    to: string | null
  }
}

const CATEGORIES = [
  "Fine Dining",
  "Cafe",
  "Fast Food",
  "Street Food",
  "Bakery",
  "Bar",
]

const TAGS = [
  "Vegan",
  "Pure Veg",
  "Pet Friendly",
  "Outdoor Seating",
  "Live Music",
  "Budget Friendly",
]

export default function FilterSidebar({
  onChange,
}: {
  onChange: (filters: Filters) => void
}) {
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    rating: null,
    tags: [],
    dateRange: { from: null, to: null },
  })

  function updateFilters(updated: Partial<Filters>) {
    const next = { ...filters, ...updated }
    setFilters(next)
    onChange(next)
  }

  function toggleItem(list: string[], value: string) {
    return list.includes(value)
      ? list.filter(v => v !== value)
      : [...list, value]
  }

  return (
    <aside className="w-80 h-screen sticky top-0 border-r border-neutral-800 bg-neutral-950 text-neutral-100 p-6 space-y-8">
      <h2 className="text-xl font-semibold tracking-tight">
        Filters
      </h2>

      <FilterSection title="Categories">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() =>
                updateFilters({
                  categories: toggleItem(filters.categories, cat),
                })
              }
              className={`px-3 py-1.5 rounded-full text-sm border transition
                ${
                  filters.categories.includes(cat)
                    ? "bg-neutral-100 text-neutral-900 border-neutral-100"
                    : "border-neutral-700 hover:border-neutral-400"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Rating">
        <RatingSelector
          value={filters.rating}
          onChange={rating => updateFilters({ rating })}
        />
      </FilterSection>

      <FilterSection title="Tags">
        <TagSelector
          tags={TAGS}
          selected={filters.tags}
          onChange={tags => updateFilters({ tags })}
        />
      </FilterSection>

      <FilterSection title="Date Range" collapsible>
        <div className="space-y-3">
          <input
            type="date"
            className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2 text-sm"
            onChange={e =>
              updateFilters({
                dateRange: {
                  ...filters.dateRange,
                  from: e.target.value,
                },
              })
            }
          />
          <input
            type="date"
            className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2 text-sm"
            onChange={e =>
              updateFilters({
                dateRange: {
                  ...filters.dateRange,
                  to: e.target.value,
                },
              })
            }
          />
        </div>
      </FilterSection>

      <button
        onClick={() =>
          updateFilters({
            categories: [],
            rating: null,
            tags: [],
            dateRange: { from: null, to: null },
          })
        }
        className="w-full py-2 rounded-md border border-neutral-700 text-sm hover:bg-neutral-900 transition"
      >
        Clear all filters
      </button>
    </aside>
  )
}