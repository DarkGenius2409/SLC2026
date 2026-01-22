import { Link, Stack } from 'expo-router';
import { View, Text } from 'tamagui';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View flex={1} alignItems="center" justifyContent="center" padding="$5" backgroundColor="$background">
        <Text fontSize="$6" fontWeight="bold">
          This screen doesn't exist.
        </Text>

        <Link href="/" style={{ marginTop: 15, paddingVertical: 15 }}>
          <Text fontSize="$3" color="$blue10">
            Go to home screen!
          </Text>
        </Link>
      </View>
    </>
  );
}
