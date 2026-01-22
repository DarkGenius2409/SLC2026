import type { ProfileButtonType } from "@/lib/firebase/types";
import { useRouter } from "expo-router";
import { Pressable, Image as RNImage } from "react-native";
import { View } from "tamagui";

type ProfileButtonProps = {
  profileButton: ProfileButtonType;
};

const ProfileButton = ({ profileButton }: ProfileButtonProps) => {
  const router = useRouter();

  const handlePress = () => {
    router.push("/profile");
  };

  return (
    <View paddingRight="$3">
      <Pressable onPress={handlePress} hitSlop={8}>
        <RNImage
          source={{ uri: profileButton.image }}
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
          }}
        />
      </Pressable>
    </View>
  );
};

export default ProfileButton;
