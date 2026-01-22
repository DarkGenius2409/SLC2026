import { useSession } from "@/lib/ctx";
import { db } from "@/lib/firebase/firebase";
import { useRouter } from "expo-router";
import { addDoc, collection, doc, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { Alert } from "react-native";
import { Button, Input, ScrollView, Text, View } from "tamagui";

export default function NewPostScreen() {
  const { user } = useSession();
  const router = useRouter();

  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreatePost = async () => {
    if (!user) {
      Alert.alert("Not signed in", "You must be signed in to create a post.");
      return;
    }

    if (!content.trim()) {
      Alert.alert("Missing content", "Please enter something to post.");
      return;
    }

    setIsSubmitting(true);

    try {
      // For now, treat every authenticated user as a Student author.
      // If you later support School-authored posts, you can branch here.
      const authorRef = doc(db, "students", user.uid) as any;

      await addDoc(collection(db, "posts"), {
        content: content.trim(),
        image: imageUrl.trim() || null,
        author: authorRef,
        likes: [],
        likeCount: 0,
        comments: [],
        commentCount: 0,
        createdAt: serverTimestamp(),
      } as any);

      setContent("");
      setImageUrl("");

      // Navigate back to the feed
      router.replace("/(tabs)");
    } catch (error: any) {
      console.error("Error creating post:", error);
      Alert.alert(
        "Error",
        error?.message || "Something went wrong while creating your post."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <View
        flex={1}
        alignItems="center"
        justifyContent="center"
        backgroundColor="$background"
        padding="$4"
      >
        <Text fontSize="$7" fontWeight="bold" marginBottom="$2.5">
          New Post
        </Text>
        <Text textAlign="center" color="$gray11">
          You need to be signed in to create a post.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      flex={1}
      backgroundColor="$background"
      contentContainerStyle={{ padding: 16 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text fontSize="$8" fontWeight="bold" marginBottom="$2.5">
        Create a Post
      </Text>

      <Input
        placeholder="What would you like to share?"
        value={content}
        onChange={(e) => setContent((e.nativeEvent as any)?.text ?? "")}
        multiline
        numberOfLines={5}
        marginBottom="$3"
        backgroundColor="$gray2"
        borderColor="$gray8"
        textAlignVertical="top"
      />

      <Input
        placeholder="Image URL (optional)"
        value={imageUrl}
        onChange={(e) => setImageUrl((e.nativeEvent as any)?.text ?? "")}
        autoCapitalize="none"
        marginBottom="$4"
        backgroundColor="$gray2"
        borderColor="$gray8"
      />

      <Button
        theme="blue"
        borderRadius="$4"
        onPress={handleCreatePost}
        disabled={isSubmitting}
      >
        <Text color="white" fontWeight="600" fontSize="$4">
          {isSubmitting ? "Posting..." : "Post"}
        </Text>
      </Button>
    </ScrollView>
  );
}
