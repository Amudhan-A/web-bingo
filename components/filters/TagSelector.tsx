
"use client"

export default function TagSelector({
  tags,
  selected,
  onChange,
}: {
  tags: string[]
  selected: string[]
  onChange: (tags: string[]) => void
}) {
  function toggle(tag: string) {
    onChange(
      selected.includes(tag)
        ? selected.filter(t => t !== tag)
        : [...selected, tag]
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => (
        <button
          key={tag}
          onClick={() => toggle(tag)}
          className={`px-3 py-1 rounded-md text-xs border transition ${
            selected.includes(tag)
              ? "bg-neutral-800 border-neutral-500"
              : "border-neutral-700 hover:border-neutral-400"
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  )
}