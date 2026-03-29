export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface Suggestion {
  id: string;
  title: string;
  description: string;
  votes: number;
  createdAt: string;
  author: string;
  comments: Comment[];
}

export const mockSuggestions: Suggestion[] = [
  {
    id: "1",
    title: "Add dark mode support",
    description: "It would be great to have a dark mode option for late-night browsing. Many modern apps support this and it reduces eye strain significantly. This could be implemented as a toggle in the settings panel.",
    votes: 42,
    createdAt: "2026-03-25",
    author: "Sarah Chen",
    comments: [
      { id: "c1", author: "Mike R.", text: "Yes! This would be amazing for accessibility.", createdAt: "2026-03-26" },
      { id: "c2", author: "Lina K.", text: "I use dark mode everywhere. +1", createdAt: "2026-03-27" },
    ],
  },
  {
    id: "2",
    title: "Weekly digest email",
    description: "Send a weekly summary of the top suggestions and their statuses so users stay informed without having to log in every day.",
    votes: 28,
    createdAt: "2026-03-27",
    author: "James Liu",
    comments: [
      { id: "c3", author: "Anna P.", text: "Would love this! Maybe make it opt-in though.", createdAt: "2026-03-28" },
    ],
  },
  {
    id: "3",
    title: "Mobile app version",
    description: "A native mobile app would make it much easier to submit suggestions on the go and vote quickly from your phone.",
    votes: 35,
    createdAt: "2026-03-26",
    author: "Priya Patel",
    comments: [],
  },
  {
    id: "4",
    title: "Integration with Slack",
    description: "Automatically post new suggestions to a Slack channel so the team stays updated in real time without switching tools.",
    votes: 19,
    
    createdAt: "2026-03-22",
    author: "Tom Wilson",
    comments: [
      { id: "c4", author: "Dev Team", text: "We're considering Teams integration instead. Stay tuned!", createdAt: "2026-03-23" },
    ],
  },
  {
    id: "5",
    title: "Anonymous submissions",
    description: "Allow users to submit suggestions anonymously to encourage more honest and open feedback without fear of judgment.",
    votes: 51,
    
    createdAt: "2026-03-20",
    author: "Anonymous",
    comments: [
      { id: "c5", author: "HR Team", text: "Great idea, we'll look into privacy implications.", createdAt: "2026-03-21" },
      { id: "c6", author: "Emily S.", text: "This would really help people speak up.", createdAt: "2026-03-22" },
    ],
  },
  {
    id: "6",
    title: "Tagging and categories",
    description: "Add the ability to tag suggestions with categories like 'UX', 'Feature', 'Bug' so they can be filtered and organized more easily.",
    votes: 15,
    
    createdAt: "2026-03-28",
    author: "Omar Fadel",
    comments: [],
  },
];
