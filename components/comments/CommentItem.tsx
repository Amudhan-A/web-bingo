"use client"

import { Comment } from "@/lib/mockComments"
import ReactionBar from "../reactions/ReactionSidebar"

function formatDate(date: string) {
  return new Date(date).toLocaleString()
}

export default function CommentItem({
  comment,
  depth = 0,
}: {
  comment: Comment
  depth?: number
}) {
  return (
    <div
      className="mt-4"
      style={{ marginLeft: depth * 16 }}
    >
      <div className="border border-neutral-800 rounded-md p-3 bg-neutral-900">
        <div className="flex justify-between text-sm text-neutral-400">
          <span className="font-medium text-neutral-200">
            {comment.author.name}
          </span>
          <span>{formatDate(comment.createdAt)}</span>
        </div>

        <p className="mt-2 text-sm text-neutral-300">
          {comment.content}
        </p>
      </div>

      {comment.replies.length > 0 && (
        <div className="mt-2">
          {comment.replies.map(reply => (
            <CommentItem
              key={reply.id}
              comment={reply}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}