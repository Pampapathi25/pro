import { mockSuggestions, type Suggestion, type Comment } from "@/data/mockData";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

let suggestions = [...mockSuggestions];

export async function fetchSuggestions(): Promise<Suggestion[]> {
  await delay(800);
  return [...suggestions];
}

export async function fetchSuggestionById(id: string): Promise<Suggestion | undefined> {
  await delay(600);
  return suggestions.find((s) => s.id === id);
}

export async function createSuggestion(title: string, description: string): Promise<Suggestion> {
  await delay(700);
  const newSuggestion: Suggestion = {
    id: String(Date.now()),
    title,
    description,
    votes: 0,
    
    createdAt: new Date().toISOString().split("T")[0],
    author: "You",
    comments: [],
  };
  suggestions = [newSuggestion, ...suggestions];
  return newSuggestion;
}

export async function addComment(suggestionId: string, text: string): Promise<Comment> {
  await delay(500);
  const comment: Comment = {
    id: String(Date.now()),
    author: "You",
    text,
    createdAt: new Date().toISOString().split("T")[0],
  };
  suggestions = suggestions.map((s) =>
    s.id === suggestionId ? { ...s, comments: [...s.comments, comment] } : s
  );
  return comment;
}

export async function voteSuggestion(suggestionId: string): Promise<number> {
  await delay(300);
  let newCount = 0;
  suggestions = suggestions.map((s) => {
    if (s.id === suggestionId) {
      newCount = s.votes + 1;
      return { ...s, votes: newCount };
    }
    return s;
  });
  return newCount;
}
