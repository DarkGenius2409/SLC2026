import React from 'react';
import { View, Text } from 'tamagui';

import { ExternalLink } from './ExternalLink';
import { MonoText } from './StyledText';

export default function EditScreenInfo({ path }: { path: string }) {
  return (
    <View>
      <View alignItems="center" marginHorizontal="$12.5">
        <Text fontSize="$5" lineHeight="$6" textAlign="center" color="$gray12">
          Open up the code for this screen:
        </Text>

        <View
          borderRadius="$1"
          paddingHorizontal="$1"
          marginVertical="$2"
          backgroundColor="$gray3"
        >
          <MonoText>{path}</MonoText>
        </View>

        <Text fontSize="$5" lineHeight="$6" textAlign="center" color="$gray12">
          Change any of the text, save the file, and your app will automatically update.
        </Text>
      </View>

      <View marginTop="$4" marginHorizontal="$5" alignItems="center">
        <ExternalLink
          style={{ paddingVertical: 15 }}
          href="https://docs.expo.io/get-started/create-a-new-app/#opening-the-app-on-your-phonetablet">
          <Text textAlign="center" color="$blue10">
            Tap here if your app doesn't automatically update after making changes
          </Text>
        </ExternalLink>
      </View>
    </View>
  );
}

