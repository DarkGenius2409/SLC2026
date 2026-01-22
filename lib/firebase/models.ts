import { DocumentReference, Timestamp } from "firebase/firestore";
import { Award } from "./types";

type DocRef<T> = DocumentReference<T>;

// User Types

export type Student = {
  id: string;

  name: string;
  email: string;

  school: DocRef<School>;

  bio?: string;
  image?: string;
  banner?: string;

  awards?: Award[];

  followers: DocRef<Student>[];
  following: DocRef<Student>[];

  followerCount: number;
  followingCount: number;

  posts: DocRef<Post>[];
  comments: DocRef<Comment>[];
  likes: DocRef<Like>[];

  notifications: DocRef<Notification>[];
  notificationCount: number;
  chats: DocRef<Chat>[];
};

export type School = {
  id: string;

  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  email: string;

  image: string;
  banner: string;

  awards: string[];

  posts: DocRef<Post>[];
  events: DocRef<Event>[];
  students: DocRef<Student>[];
};

// Chat Types
export type Chat = {
  id: string;
  participants: DocRef<Student>[];
  messages: DocRef<Message>[];
};

export type Message = {
  id: string;
  content: string;
  author: DocRef<Student>;
  chat: DocRef<Chat>;
  createdAt: Timestamp;
};

export type Notification = {
  id: string;
  title: string;
  message: string;
  recipient: DocRef<Student>;
  createdAt: Timestamp;
};

// Event Types

export type Event = {
  id: string;

  name: string;
  description?: string;
  image: string;

  organizer: DocRef<School> | "FBLA";

  startDate: Timestamp;
  endDate: Timestamp;
  location: string;
  category: string;
  color: string;

  attendees: DocRef<Student>[];
};

// Post Types

export type Comment = {
  id: string;

  content: string;

  author: DocRef<Student>;
  post: DocRef<Post> | DocRef<Comment>;

  likes: DocRef<Like>[];
  createdAt: Timestamp;
};

export type Post = {
  id: string;

  content: string;
  image?: string;

  author: DocRef<Student> | DocRef<School>;

  likes: DocRef<Like>[];
  likeCount: number;
  comments: DocRef<Comment>[];
  commentCount: number;

  createdAt: Timestamp;
};

export type Like = {
  id: string;

  user: DocRef<Student>;
  target: DocRef<Post> | DocRef<Comment>;
};
