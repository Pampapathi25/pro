import { Link } from "react-router-dom";
import { type Suggestion } from "@/data/mockData";
import VoteButton from "./VoteButton";
import { CalendarDays, MessageCircle } from "lucide-react";

interface SuggestionCardProps {
  suggestion: Suggestion;
  voted: boolean;
  onVote: (id: string) => void;
}

const SuggestionCard = ({ suggestion, voted, onVote }: SuggestionCardProps) => {
  return (
    <div className="group glass-card rounded-lg p-5 hover:shadow-md transition-all animate-fade-in">
      <div className="flex items-start gap-4">
        <div className="hidden sm:block pt-1">
          <VoteButton votes={suggestion.votes} voted={voted} onVote={() => onVote(suggestion.id)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <CalendarDays className="h-3 w-3" />
              {suggestion.createdAt}
            </span>
          </div>
          <Link to={`/suggestion/${suggestion.id}`}>
            <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors truncate">
              {suggestion.title}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {suggestion.description}
          </p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">by {suggestion.author}</span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <MessageCircle className="h-3 w-3" />
                {suggestion.comments.length}
              </span>
            </div>
            <div className="sm:hidden">
              <VoteButton votes={suggestion.votes} voted={voted} onVote={() => onVote(suggestion.id)} />
            </div>
            <Link
              to={`/suggestion/${suggestion.id}`}
              className="text-sm font-medium text-primary hover:underline hidden sm:inline"
            >
              View Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuggestionCard;
