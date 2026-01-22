
"use client"

import { useState } from "react"

export default function AddCommentBox({
  onAdd,
}: {
  onAdd: (content: string) => void
}) {
  const [content, setContent] = useState("")

  function handleSubmit() {
    if (!content.trim()) return
    onAdd(content)
    setContent("")
  }

  return (
    <div className="mt-4 border border-neutral-800 rounded-md p-3 bg-neutral-900">
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Write a review..."
        className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-sm text-neutral-200 resize-none"
        rows={3}
      />

      <div className="flex justify-end mt-2">
        <button
          onClick={handleSubmit}
          className="text-sm px-3 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white"
        >
          Post
        </button>
      </div>
    </div>
  )
}