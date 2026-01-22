
"use client"

export default function RatingSelector({
  value,
  onChange,
}: {
  value: number | null
  onChange: (rating: number | null) => void
}) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          onClick={() => onChange(star === value ? null : star)}
          className={`text-lg transition ${
            value && star <= value
              ? "text-yellow-400"
              : "text-neutral-600 hover:text-neutral-300"
          }`}
        >
          ★
        </button>
      ))}
    </div>
  )
}