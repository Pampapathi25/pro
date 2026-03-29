import { useState, useEffect, useCallback } from "react";
import SuggestionCard from "@/components/SuggestionCard";
import { fetchSuggestions, voteSuggestion } from "@/services/fakeApi";
import type { Suggestion } from "@/data/mockData";
import { ArrowDownUp, Loader2, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";

type SortMode = "newest" | "popular";

const Dashboard = () => {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<SortMode>("popular");
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setLoading(true);
    fetchSuggestions().then((data) => {
      setSuggestions(data);
      setLoading(false);
    });
  }, []);

  const sorted = [...suggestions].sort((a, b) =>
    sort === "popular" ? b.votes - a.votes : b.createdAt.localeCompare(a.createdAt)
  );

  const handleVote = useCallback(async (id: string) => {
    if (votedIds.has(id)) return;
    setVotedIds((prev) => new Set(prev).add(id));
    const newCount = await voteSuggestion(id);
    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, votes: newCount } : s))
    );
  }, [votedIds]);

  return (
    <div className="container py-8 max-w-3xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">Suggestions</h1>
          <p className="text-muted-foreground text-sm mt-1">Browse and vote on ideas from the community</p>
        </div>
        <div className="flex items-center gap-2">
          <ArrowDownUp className="h-4 w-4 text-muted-foreground" />
          <Button
            variant={sort === "popular" ? "default" : "outline"}
            size="sm"
            onClick={() => setSort("popular")}
          >
            Most Voted
          </Button>
          <Button
            variant={sort === "newest" ? "default" : "outline"}
            size="sm"
            onClick={() => setSort("newest")}
          >
            Newest
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : sorted.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Inbox className="h-12 w-12 mx-auto mb-3 opacity-40" />
          <p className="font-medium">No suggestions yet</p>
          <p className="text-sm">Be the first to submit an idea!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((s) => (
            <SuggestionCard
              key={s.id}
              suggestion={s}
              voted={votedIds.has(s.id)}
              onVote={handleVote}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
