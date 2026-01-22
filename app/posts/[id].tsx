import PostListItem from "@/components/PostListItem";
import { postConverter } from "@/lib/firebase/converters";
import { db } from "@/lib/firebase/firebase";
import type { Post as FirebasePost } from "@/lib/firebase/models";
import { PostWithResolvedAuthor } from "@/lib/firebase/types";
import { useLocalSearchParams } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator } from "react-native";
import { Text, View } from "tamagui";

const PostDetails = () => {
  const { id } = useLocalSearchParams();
  const [post, setPost] = useState<PostWithResolvedAuthor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      if (!id || typeof id !== "string") return;
      
      try {
        const postRef = doc(db, "posts", id).withConverter(postConverter);
        const postDoc = await getDoc(postRef);
        
        if (postDoc.exists()) {
          const firebasePost = postDoc.data() as FirebasePost;

          // Resolve author reference
          let authorData: {
            id: string;
            name: string;
            position: string;
            image: string;
          } | null = null;

          if (firebasePost.author) {
            try {
              const authorDoc = await getDoc(firebasePost.author as any);
              if (authorDoc.exists()) {
                const author = authorDoc.data() as any;
                if (author?.name) {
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

          if (authorData) {
            const { likes: _likes, ...postWithoutLikes } = firebasePost;
            setPost({
              ...postWithoutLikes,
              id: postDoc.id,
              author: authorData,
              likes: firebasePost.likeCount || 0,
            });
          }
        }
      } catch (error) {
        console.error("Error fetching post:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <View flex={1} alignItems="center" justifyContent="center" backgroundColor="$background">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!post) {
    return (
      <View flex={1} alignItems="center" justifyContent="center" backgroundColor="$background">
        <Text>Not found</Text>
      </View>
    );
  }

  return (
    <View flex={1} backgroundColor="$background">
      <PostListItem post={post} />
    </View>
  );
};

export default PostDetails;
