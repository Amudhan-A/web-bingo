
"use client"

export default function BookmarkButton({
  active,
  onToggle,
}: {
  active: boolean
  onToggle: () => void
}) {
  return (
    <button
      onClick={onToggle}
      className={`text-sm transition ${
        active
          ? "text-yellow-400"
          : "text-neutral-500 hover:text-neutral-300"
      }`}
      aria-label="Save restaurant"
    >
      ★
    </button>
  )
}