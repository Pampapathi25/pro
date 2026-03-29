import { useState } from "react";
import { createSuggestion } from "@/services/fakeApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2 } from "lucide-react";

const SubmitSuggestion = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!title.trim() || !description.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      await createSuggestion(title.trim(), description.trim());
      setSuccess(true);
      setTitle("");
      setDescription("");
      setTimeout(() => setSuccess(false), 4000);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-8 max-w-xl">
      <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Submit an Idea</h1>
      <p className="text-muted-foreground text-sm mb-6">Share your suggestion with the community</p>

      {success && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-accent text-accent-foreground mb-4 animate-fade-in">
          <CheckCircle2 className="h-5 w-5" />
          <span className="text-sm font-medium">Your suggestion has been submitted!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="text-sm font-medium text-foreground mb-1 block">Title</label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="A short, descriptive title"
            maxLength={120}
          />
        </div>
        <div>
          <label htmlFor="desc" className="text-sm font-medium text-foreground mb-1 block">Description</label>
          <Textarea
            id="desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Explain your idea in detail…"
            className="min-h-[140px]"
            maxLength={2000}
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
          Submit Suggestion
        </Button>
      </form>
    </div>
  );
};

export default SubmitSuggestion;
