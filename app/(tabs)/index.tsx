import PostListItem from "@/components/PostListItem";
import { postConverter } from "@/lib/firebase/converters";
import { db } from "@/lib/firebase/firebase";
import type { Post as FirebasePost } from "@/lib/firebase/models";
import type { PostWithResolvedAuthor } from "@/lib/firebase/types";
import {
  collection,
  getDoc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList } from "react-native";
import { Text, View } from "tamagui";

export default function HomeFeed() {
  const [posts, setPosts] = useState<PostWithResolvedAuthor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch posts ordered by createdAt descending
        const postsQuery = query(
          collection(db, "posts"),
          orderBy("createdAt", "desc")
        ).withConverter(postConverter);

        const postsSnapshot = await getDocs(postsQuery);
        const postsData: PostWithResolvedAuthor[] = [];

        // Fetch each post and resolve author references
        for (const docSnapshot of postsSnapshot.docs) {
          const post = docSnapshot.data() as FirebasePost;

          // Resolve author reference
          let authorData: {
            id: string;
            name: string;
            position: string;
            image: string;
          } | null = null;

          if (post.author) {
            try {
              // Handle both Student and School author types
              const authorDoc = await getDoc(post.author as any);
              if (authorDoc.exists()) {
                const author = authorDoc.data() as any;
                // Determine if author is a Student or School
                if (author?.name) {
                  // Check if it's a Student (has bio) or School (has address)
                  const position = author.bio
                    ? author.bio
                    : author.address
                      ? `${author.city || ""}, ${author.state || ""}`.trim() ||
                        "School"
                      : author.email || "Member";

                  authorData = {
                    id: authorDoc.id,
                    name: author.name,
                    position,
                    image: author.image || "",
                  };
                }
              }
            } catch (err) {
              console.error("Error fetching author:", err);
            }
          }

          // If we couldn't fetch author, skip this post
          if (!authorData) {
            continue;
          }

          // Transform to PostWithResolvedAuthor format
          const { likes: _likes, ...postWithoutLikes } = post;
          postsData.push({
            ...postWithoutLikes,
            id: docSnapshot.id,
            author: authorData,
            likes: post.likeCount || 0,
          });
        }

        setPosts(postsData);
      } catch (err) {
        console.error("Error fetching posts:", err);
        setError("Failed to load posts");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <View
        flex={1}
        backgroundColor="$background"
        alignItems="center"
        justifyContent="center"
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View
        flex={1}
        backgroundColor="$background"
        alignItems="center"
        justifyContent="center"
      >
        <Text color="$red10">{error}</Text>
      </View>
    );
  }

  return (
    <View flex={1} backgroundColor="$background">
      <FlatList
        data={posts}
        renderItem={({ item }) => <PostListItem post={item} />}
        contentContainerStyle={{ gap: 10, padding: 10 }}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View alignItems="center" justifyContent="center" padding="$4">
            <Text color="$gray11">No posts yet</Text>
          </View>
        }
      />
    </View>
  );
}
