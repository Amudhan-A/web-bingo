"use client"

import { ReactionType, Reactions } from "@/lib/mockComments"
import { useState } from "react"

const EMOJI_MAP: Record<ReactionType, string> = {
  like: "👍",
  love: "👎",
  laugh: "💓",
}

export default function ReactionBar({
  initialReactions,
}: {
  initialReactions: Reactions
}) {
  const [reactions, setReactions] =
    useState<Reactions>(initialReactions)

  const [userReacted, setUserReacted] = useState<
    ReactionType | null
  >(null)

  function toggleReaction(type: ReactionType) {
    setReactions(prev => {
      const next = { ...prev }

      if (userReacted === type) {
        next[type] -= 1
        setUserReacted(null)
      } else {
        if (userReacted) {
          next[userReacted] -= 1
        }
        next[type] += 1
        setUserReacted(type)
      }

      return next
    })
  }

  return (
    <div className="mt-3 flex gap-3">
      {Object.keys(EMOJI_MAP).map(key => {
        const type = key as ReactionType
        const active = userReacted === type

        return (
          <button
            key={type}
            onClick={() => toggleReaction(type)}
            className={`flex items-center gap-1 text-sm px-2 py-1 rounded border transition
              ${
                active
                  ? "border-neutral-400 bg-neutral-800"
                  : "border-neutral-700 hover:border-neutral-400"
              }`}
          >
            <span>{EMOJI_MAP[type]}</span>
            <span>{reactions[type]}</span>
          </button>
        )
      })}
    </div>
  )
}