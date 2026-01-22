import ExperienceListItem from "@/components/AwardsListItem";
import { useSession } from "@/lib/ctx";
import { studentConverter } from "@/lib/firebase/converters";
import { db } from "@/lib/firebase/firebase";
import { StudentDisplay } from "@/lib/firebase/types";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useLayoutEffect, useState } from "react";
import { ActivityIndicator, Image as RNImage } from "react-native";
import { Button, ScrollView, Text, View } from "tamagui";

const UserProfile = () => {
  const [user, setUser] = useState<StudentDisplay | null>(null);
  const [loading, setLoading] = useState(true);
  const { id } = useLocalSearchParams();
  const navigation = useNavigation();
  const router = useRouter();
  const { signOut } = useSession();

  useEffect(() => {
    const fetchUser = async () => {
      if (!id || typeof id !== "string") return;

      try {
        const userRef = doc(db, "students", id).withConverter(studentConverter);
        const userDoc = await getDoc(userRef);

        if (userDoc.exists()) {
          const student = userDoc.data();
          const studentDisplay: StudentDisplay = {
            ...student,
            id: userDoc.id,
          };
          setUser(studentDisplay);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  useLayoutEffect(() => {
    if (user) {
      navigation.setOptions({ title: user.name });
    }
  }, [user, navigation]);

  const handleLogout = async () => {
    try {
      await signOut();
      // Root layout effect will redirect to /login when user is null,
      // but we can also ensure we're on a non-profile route.
      router.replace("/login");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  if (loading) {
    return (
      <View
        flex={1}
        alignItems="center"
        justifyContent="center"
        backgroundColor="$background"
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
    return (
      <View
        flex={1}
        alignItems="center"
        justifyContent="center"
        backgroundColor="$background"
      >
        <Text>User not found</Text>
      </View>
    );
  }

  return (
    <ScrollView flex={1} backgroundColor="$background">
      <View marginBottom="$1.25" backgroundColor="white">
        {user.image && (
          <RNImage
            source={{ uri: user.image }}
            style={{ width: "100%", height: 150, marginBottom: -60 }}
          />
        )}
        <View padding="$2.5">
          {user.image && (
            <RNImage
              source={{ uri: user.image }}
              style={{
                width: 100,
                aspectRatio: 1,
                borderRadius: 100,
                borderWidth: 3,
                borderColor: "white",
                marginBottom: 10,
              }}
            />
          )}

          <Text fontSize="$8" fontWeight="500" marginBottom="$1">
            {user.name}
          </Text>
          {user.schoolName && (
            <Text marginBottom="$2.5">{user.schoolName}</Text>
          )}

          <Button theme="blue" borderRadius={100} marginVertical="$2.5">
            <Text color="white" fontWeight="600" fontSize="$4">
              Connect
            </Text>
          </Button>
        </View>
      </View>

      {user.bio && (
        <View padding="$2.5" marginVertical="$1.25" backgroundColor="white">
          <Text fontSize="$6" fontWeight="600" marginVertical="$1.25">
            About
          </Text>
          <Text>{user.bio}</Text>
        </View>
      )}

      {user.awards && user.awards.length > 0 && (
        <View padding="$2.5" marginVertical="$1.25" backgroundColor="white">
          <Text fontSize="$6" fontWeight="600" marginVertical="$1.25">
            Experience
          </Text>

          {user.awards.map((award) => (
            <ExperienceListItem award={award} key={award.id} />
          ))}
        </View>
      )}

      <View padding="$2.5" marginVertical="$1.25" backgroundColor="white">
        <Button
          theme="red"
          borderRadius={100}
          marginVertical="$1.25"
          onPress={handleLogout}
        >
          <Text color="white" fontWeight="600" fontSize="$4">
            Log out
          </Text>
        </Button>
      </View>
    </ScrollView>
  );
};

export default UserProfile;
