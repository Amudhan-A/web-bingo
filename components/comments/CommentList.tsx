"use client"

import { useState } from "react"
import { Comment } from "@/lib/mockComments"
import CommentItem from "./CommentItem"
import AddCommentBox from "./AddCommentBox"

export default function CommentList({
  comments: initialComments,
  restaurantId,
}: {
  comments: Comment[]
  restaurantId: string
}) {
  const [comments, setComments] = useState<Comment[]>(initialComments)

  function addComment(content: string) {
    const newComment: Comment = {
      id: crypto.randomUUID(),
      restaurantId,
      author: {
        name: "Anonymous",
      },
      content,
      createdAt: new Date().toISOString(),
      reactions: {
        like: 0,
        love: 0,
        laugh: 0,
      },
      replies: [],
    }

    setComments(prev => [newComment, ...prev])
  }

  return (
    <div className="mt-6 space-y-4">
      {/* Add comment box */}
      <AddCommentBox onAdd={addComment} />

      {/* Empty state */}
      {comments.length === 0 && (
        <p className="text-sm text-neutral-400">
          No reviews yet.
        </p>
      )}

      {/* Comment list */}
      {comments.map(comment => (
        <CommentItem
          key={comment.id}
          comment={comment}
        />
      ))}
    </div>
  )
}
