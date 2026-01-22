import { auth, db } from "@/lib/firebase/firebase";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword, UserCredential } from "firebase/auth";
import { collection, doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import { Alert } from "react-native";
import { Button, Input, Spinner, Text, View, XStack, YStack } from "tamagui";

type Role = "student" | "school";

export default function SignUpScreen() {
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState<Role | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Student fields
  const [bio, setBio] = useState("");

  // School fields
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSelectRole = (selectedRole: Role) => {
    setRole(selectedRole);
  };

  const handleNext = () => {
    if (!role) {
      Alert.alert(
        "Select role",
        "Please choose Student or School to continue."
      );
      return;
    }
    setStep(2);
  };

  const handleSignUp = async () => {
    if (!role) {
      Alert.alert("Error", "Please select a role.");
      return;
    }

    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all required fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters.");
      return;
    }

    if (role === "school" && (!address || !city || !state || !zip)) {
      Alert.alert(
        "Error",
        "Please fill in all school address fields (address, city, state, zip)."
      );
      return;
    }

    setIsLoading(true);

    try {
      const cred: UserCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const uid = cred.user.uid;

      if (role === "student") {
        const studentRef = doc(collection(db, "students"), uid);

        await setDoc(studentRef, {
          name,
          email: email.trim(),
          bio: bio || "",
          image:
            cred.user.photoURL ??
            "https://images.pexels.com/photos/769772/pexels-photo-769772.jpeg",
          banner:
            "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
          awards: [],
          followers: [],
          following: [],
          followerCount: 0,
          followingCount: 0,
          posts: [],
          comments: [],
          likes: [],
          notifications: [],
          notificationCount: 0,
          chats: [],
        });
      } else {
        const schoolRef = doc(collection(db, "schools"), uid);

        await setDoc(schoolRef, {
          name,
          address,
          city,
          state,
          zip,
          email: email.trim(),
          image:
            "https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg",
          banner:
            "https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg",
          awards: [],
          posts: [],
          events: [],
          students: [],
        });
      }

      router.replace("/(tabs)");
    } catch (error: any) {
      console.error("Sign up error", error);
      Alert.alert(
        "Sign Up Error",
        error?.message || "Failed to create your account."
      );
    } finally {
      setIsLoading(false);
    }
  };

  function getText(e: any): string {
    return "text" in e.nativeEvent ? e.nativeEvent.text : "";
  }

  return (
    <View
      flex={1}
      justifyContent="center"
      padding="$5"
      backgroundColor="$background"
    >
      <YStack gap="$4">
        <YStack alignItems="center">
          <Text
            fontSize="$10"
            fontWeight="bold"
            textAlign="center"
            marginBottom="$1"
          >
            Create Account
          </Text>
          <Text fontSize="$4" textAlign="center" color="$gray10">
            {step === 1
              ? "First, tell us who you are"
              : role === "student"
                ? "Student details"
                : "School details"}
          </Text>
        </YStack>

        {step === 1 ? (
          <YStack gap="$3">
            <Text fontSize="$4" fontWeight="600">
              I am signing up as:
            </Text>
            <XStack gap="$3">
              <Button
                flex={1}
                theme={role === "student" ? "blue" : "gray"}
                borderRadius="$4"
                onPress={() => handleSelectRole("student")}
              >
                <Text
                  color={role === "student" ? "white" : "$gray11"}
                  fontWeight="600"
                >
                  Student
                </Text>
              </Button>
              <Button
                flex={1}
                theme={role === "school" ? "blue" : "gray"}
                borderRadius="$4"
                onPress={() => handleSelectRole("school")}
              >
                <Text
                  color={role === "school" ? "white" : "$gray11"}
                  fontWeight="600"
                >
                  School
                </Text>
              </Button>
            </XStack>

            <Button theme="blue" borderRadius="$4" onPress={handleNext}>
              <Text color="white" fontWeight="600">
                Continue
              </Text>
            </Button>

            <Button
              variant="outlined"
              theme="gray"
              borderRadius="$4"
              onPress={() => router.replace("/login")}
            >
              <Text color="$gray11">Back to Login</Text>
            </Button>
          </YStack>
        ) : (
          <YStack gap="$3">
            <Input
              placeholder={role === "student" ? "Full name" : "School name"}
              value={name}
              onChange={(e) => setName(getText(e))}
              autoCapitalize="words"
              marginBottom="$2"
              backgroundColor="$gray2"
              borderColor="$gray8"
            />

            <Input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(getText(e))}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              marginBottom="$2"
              backgroundColor="$gray2"
              borderColor="$gray8"
            />

            <Input
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(getText(e))}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password"
              marginBottom="$2"
              backgroundColor="$gray2"
              borderColor="$gray8"
            />

            <Input
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setPassword(getText(e))}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password"
              marginBottom="$2"
              backgroundColor="$gray2"
              borderColor="$gray8"
            />

            {role === "student" ? (
              <Input
                placeholder="Short bio (optional)"
                value={bio}
                onChange={(e) => setBio(getText(e))}
                multiline
                numberOfLines={3}
                marginBottom="$2"
                backgroundColor="$gray2"
                borderColor="$gray8"
              />
            ) : (
              <>
                <Input
                  placeholder="Street address"
                  value={address}
                  onChange={(e) => setAddress(getText(e))}
                  autoCapitalize="words"
                  marginBottom="$2"
                  backgroundColor="$gray2"
                  borderColor="$gray8"
                />
                <Input
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(getText(e))}
                  autoCapitalize="words"
                  marginBottom="$2"
                  backgroundColor="$gray2"
                  borderColor="$gray8"
                />
                <Input
                  placeholder="State"
                  value={state}
                  onChange={(e) => setState(getText(e))}
                  autoCapitalize="characters"
                  marginBottom="$2"
                  backgroundColor="$gray2"
                  borderColor="$gray8"
                />
                <Input
                  placeholder="ZIP code"
                  value={zip}
                  onChange={(e) => setZip(getText(e))}
                  keyboardType="numeric"
                  marginBottom="$2"
                  backgroundColor="$gray2"
                  borderColor="$gray8"
                />
              </>
            )}

            <Button
              theme="blue"
              borderRadius="$4"
              onPress={handleSignUp}
              disabled={isLoading}
            >
              {isLoading ? (
                <Spinner color="white" />
              ) : (
                <Text color="white" fontWeight="600">
                  Create account
                </Text>
              )}
            </Button>

            <Button
              variant="outlined"
              theme="gray"
              borderRadius="$4"
              onPress={() => setStep(1)}
              disabled={isLoading}
            >
              <Text color="$gray11">Back</Text>
            </Button>
          </YStack>
        )}
      </YStack>
    </View>
  );
}
