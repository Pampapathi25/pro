import type { Comment } from "@/data/mockData";
import { UserCircle } from "lucide-react";

interface CommentListProps {
  comments: Comment[];
}

const CommentList = ({ comments }: CommentListProps) => {
  if (comments.length === 0) {
    return (
      <p className="text-sm text-muted-foreground italic py-4">No comments yet. Be the first to share your thoughts!</p>
    );
  }

  return (
    <div className="space-y-3">
      {comments.map((comment) => (
        <div key={comment.id} className="flex gap-3 p-3 rounded-md bg-secondary/50">
          <UserCircle className="h-8 w-8 text-muted-foreground shrink-0 mt-0.5" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">{comment.author}</span>
              <span className="text-xs text-muted-foreground">{comment.createdAt}</span>
            </div>
            <p className="text-sm text-foreground/80 mt-0.5">{comment.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommentList;
