import { ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VoteButtonProps {
  votes: number;
  voted: boolean;
  onVote: () => void;
  loading?: boolean;
}

const VoteButton = ({ votes, voted, onVote, loading }: VoteButtonProps) => {
  return (
    <Button
      variant={voted ? "default" : "outline"}
      size="sm"
      onClick={onVote}
      disabled={voted || loading}
      className="gap-1.5 transition-all"
    >
      <ThumbsUp className="h-4 w-4" />
      <span className="font-semibold">{votes}</span>
    </Button>
  );
};

export default VoteButton;
