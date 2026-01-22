"use client"

import { useState } from "react"

export default function FilterSection({
  title,
  children,
  collapsible = false,
}: {
  title: string
  children: React.ReactNode
  collapsible?: boolean
}) {
  const [open, setOpen] = useState(true)

  return (
    <section className="space-y-4">
      <button
        disabled={!collapsible}
        onClick={() => collapsible && setOpen(!open)}
        className="w-full flex items-center justify-between text-sm font-medium text-neutral-300"
      >
        {title}
        {collapsible && (
          <span className="text-xs">{open ? "−" : "+"}</span>
        )}
      </button>

      {open && <div>{children}</div>}
    </section>
  )
}