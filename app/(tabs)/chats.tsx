import { Text, View } from "tamagui";

export default function ChatsScreen() {
  return (
    <View
      flex={1}
      alignItems="center"
      justifyContent="center"
      backgroundColor="$background"
    >
      <Text fontSize="$8" fontWeight="bold" marginBottom="$2.5">
        Chats Screen
      </Text>
      <Text>Coming soon!</Text>
    </View>
  );
}
