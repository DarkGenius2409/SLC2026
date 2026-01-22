import {
  DocumentData,
  FirestoreDataConverter,
  QueryDocumentSnapshot,
  SnapshotOptions,
} from "firebase/firestore";

import type {
  Chat,
  Comment,
  Event,
  Like,
  Message,
  Notification,
  Post,
  School,
  Student,
} from "@/lib/firebase/models";

export const studentConverter: FirestoreDataConverter<Student> = {
  toFirestore(student: Student): DocumentData {
    const { id, ...data } = student;
    return data;
  },

  fromFirestore(
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions
  ): Student {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      ...data,
    } as Student;
  },
};

export const schoolConverter: FirestoreDataConverter<School> = {
  toFirestore(school: School): DocumentData {
    const { id, ...data } = school;
    return data; 
  },

  fromFirestore(
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions
  ): School {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      ...data,
    } as School;
  },
};

export const eventConverter: FirestoreDataConverter<Event> = {
  toFirestore(event: Event): DocumentData {
    const { id, ...data } = event;
    return data;
  },

  fromFirestore(
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions
  ): Event {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      ...data,
    } as Event;
  },
};

export const postConverter: FirestoreDataConverter<Post> = {
  toFirestore(post: Post): DocumentData {
    const { id, ...data } = post;
    return data;
  },

  fromFirestore(
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions
  ): Post {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      ...data,
    } as Post;
  },
};

export const commentConverter: FirestoreDataConverter<Comment> = {
  toFirestore(comment: Comment): DocumentData {
    const { id, ...data } = comment;
    return data;
  },

  fromFirestore(
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions
  ): Comment {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      ...data,
    } as Comment;
  },
};

export const likeConverter: FirestoreDataConverter<Like> = {
  toFirestore(like: Like): DocumentData {
    const { id, ...data } = like;
    return data;
  },

  fromFirestore(
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions
  ): Like {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      ...data,
    } as Like;
  },
};

export const notificationConverter: FirestoreDataConverter<Notification> = {
  toFirestore(notification: Notification): DocumentData {
    const { id, ...data } = notification;
    return data;
  },

  fromFirestore(
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions
  ): Notification {
    return {
      id: snapshot.id,
      ...(snapshot.data(options) as Omit<Notification, "id">),
    };
  },
};

export const messageConverter: FirestoreDataConverter<Message> = {
  toFirestore(message: Message): DocumentData {
    const { id, ...data } = message;
    return data;
  },

  fromFirestore(
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions
  ): Message {
    return {
      id: snapshot.id,
      ...(snapshot.data(options) as Omit<Message, "id">),
    };
  },
};

export const chatConverter: FirestoreDataConverter<Chat> = {
  toFirestore(chat: Chat): DocumentData {
    const { id, ...data } = chat;
    return data;
  },

  fromFirestore(
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions
  ): Chat {
    return {
      id: snapshot.id,
      ...(snapshot.data(options) as Omit<Chat, "id">),
    };
  },
};
