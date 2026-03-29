import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchSuggestionById, voteSuggestion, addComment } from "@/services/fakeApi";
import type { Suggestion } from "@/data/mockData";
import VoteButton from "@/components/VoteButton";
import CommentList from "@/components/CommentList";
import CommentInput from "@/components/CommentInput";
import { ArrowLeft, CalendarDays, Loader2, UserCircle } from "lucide-react";

const SuggestionDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [loading, setLoading] = useState(true);
  const [voted, setVoted] = useState(false);
  const [voteLoading, setVoteLoading] = useState(false);
  const [commentLoading, setCommentLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchSuggestionById(id).then((data) => {
      setSuggestion(data ?? null);
      setLoading(false);
    });
  }, [id]);

  const handleVote = useCallback(async () => {
    if (voted || !suggestion) return;
    setVoteLoading(true);
    const newCount = await voteSuggestion(suggestion.id);
    setSuggestion((prev) => (prev ? { ...prev, votes: newCount } : prev));
    setVoted(true);
    setVoteLoading(false);
  }, [voted, suggestion]);

  const handleComment = useCallback(async (text: string) => {
    if (!suggestion) return;
    setCommentLoading(true);
    const comment = await addComment(suggestion.id, text);
    setSuggestion((prev) => (prev ? { ...prev, comments: [...prev.comments, comment] } : prev));
    setCommentLoading(false);
  }, [suggestion]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!suggestion) {
    return (
      <div className="container py-8 max-w-2xl text-center">
        <p className="text-muted-foreground">Suggestion not found.</p>
        <Link to="/" className="text-primary hover:underline text-sm mt-2 inline-block">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="container py-8 max-w-2xl">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to suggestions
      </Link>

      <div className="glass-card rounded-lg p-6 mb-6 animate-fade-in">
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <CalendarDays className="h-3 w-3" /> {suggestion.createdAt}
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <UserCircle className="h-3 w-3" /> {suggestion.author}
          </span>
        </div>
        <h1 className="font-heading text-2xl font-bold text-foreground mb-3">{suggestion.title}</h1>
        <p className="text-foreground/80 leading-relaxed">{suggestion.description}</p>
        <div className="mt-5">
          <VoteButton votes={suggestion.votes} voted={voted} onVote={handleVote} loading={voteLoading} />
        </div>
      </div>

      <div className="glass-card rounded-lg p-6 animate-fade-in">
        <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
          Comments ({suggestion.comments.length})
        </h2>
        <CommentList comments={suggestion.comments} />
        <div className="mt-4 pt-4 border-t border-border">
          <CommentInput onSubmit={handleComment} loading={commentLoading} />
        </div>
      </div>
    </div>
  );
};

export default SuggestionDetails;
