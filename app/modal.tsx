import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';
import { View, Text, Separator } from 'tamagui';

import EditScreenInfo from '@/components/EditScreenInfo';

export default function ModalScreen() {
  return (
    <View flex={1} alignItems="center" justifyContent="center" backgroundColor="$background">
      <Text fontSize="$6" fontWeight="bold">
        Modal
      </Text>
      <Separator marginVertical="$7.5" width="80%" />
      <EditScreenInfo path="app/modal.tsx" />

      {/* Use a light status bar on iOS to account for the black space above the modal */}
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </View>
  );
}
