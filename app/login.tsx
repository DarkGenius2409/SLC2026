import { useSession } from "@/lib/ctx";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { Button, Input, Spinner, Text, View } from "tamagui";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, signUp, signInAnon } = useSession();
  const router = useRouter();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    setIsLoading(true);
    try {
      await signIn(email, password);
      router.replace("/(tabs)");
    } catch (error: any) {
      Alert.alert("Sign In Error", error.message || "Failed to sign in");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = () => {
    router.push("/signup");
  };

  const handleAnonymousSignIn = async () => {
    setIsLoading(true);
    try {
      await signInAnon();
      router.replace("/(tabs)");
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to sign in anonymously");
    } finally {
      setIsLoading(false);
    }
  };

  function getInputText(e: any): string | null {
    console.log("getInputText", e);
    const ne = e?.nativeEvent;
    return ne && typeof ne === "object" && "text" in ne ? ne.text : null;
  }

  return (
    <View
      flex={1}
      justifyContent="center"
      padding="$5"
      backgroundColor="$background"
    >
      <Text
        fontSize="$10"
        fontWeight="bold"
        textAlign="center"
        marginBottom="$2"
      >
        Welcome
      </Text>
      <Text fontSize="$4" textAlign="center" color="$gray10" marginBottom="$4">
        Sign in to continue
      </Text>

      <View width="100%">
        <Input
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
          marginBottom="$4"
          backgroundColor="$gray2"
          borderColor="$gray8"
        />

        <Input
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          secureTextEntry
          autoCapitalize="none"
          autoComplete="password"
          marginBottom="$4"
          backgroundColor="$gray2"
          borderColor="$gray8"
          type="password"
        />

        <Button
          theme="blue"
          onPress={handleSignIn}
          disabled={isLoading}
          marginBottom="$3"
        >
          {isLoading ? (
            <Spinner color="white" />
          ) : (
            <Text color="white" fontWeight="600">
              Sign In
            </Text>
          )}
        </Button>

        <Button
          variant="outlined"
          theme="blue"
          onPress={handleSignUp}
          disabled={isLoading}
          marginBottom="$3"
        >
          <Text color="$blue10" fontWeight="600">
            Sign Up
          </Text>
        </Button>

        <Button
          variant="outlined"
          theme="gray"
          onPress={handleAnonymousSignIn}
          disabled={isLoading}
          marginTop="$2"
        >
          <Text color="$gray11" fontWeight="400">
            Continue as Guest
          </Text>
        </Button>
      </View>
    </View>
  );
}
