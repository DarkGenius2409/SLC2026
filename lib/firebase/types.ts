import type { Event, Post, Student } from "./models";

// Resolved types for display components
export type ResolvedAuthor = {
  id: string;
  name: string;
  image: string;
};

export type PostWithResolvedAuthor = Omit<Post, "author" | "likes"> & {
  author: ResolvedAuthor;
  likes: number; // For compatibility with PostListItem (replaces likes array with count)
};

export type EventDisplay = Omit<
  Event,
  "startDate" | "endDate" | "organizer"
> & {
  title?: string; // Alias for name (optional for compatibility)
  name: string; // Event name
  date: string; // ISO date string from startDate
  time: string; // Formatted time from startDate
  organizerName?: string; // Resolved organizer name
};

export type StudentDisplay = Omit<
  Student,
  | "school"
  | "posts"
  | "comments"
  | "likes"
  | "notifications"
  | "chats"
  | "followers"
  | "following"
> & {
  schoolName?: string; // Resolved school name
};

export type Award = {
  id: number;
  title: string;
};

export type ProfileButtonType = {
  image: string;
};
