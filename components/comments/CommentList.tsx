
"use client"

import { Comment } from "@/lib/mockComments"
import CommentItem from "./CommentItem"

export default function CommentList({
  comments,
}: {
  comments: Comment[]
}) {
  if (comments.length === 0) {
    return (
      <p className="text-sm text-neutral-400">
        No reviews yet.
      </p>
    )
  }

  return (
    <div className="mt-6">
      {comments.map(comment => (
        <CommentItem
          key={comment.id}
          comment={comment}
        />
      ))}
    </div>
  )
}