import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import React from "react";
import { useTheme } from "tamagui";

import ProfileButton from "@/components/ProfileButton";
import { useColorScheme } from "@/components/useColorScheme";
import { useSession } from "@/lib/ctx";
import type { ProfileButtonType } from "@/lib/firebase/types";

// You can explore the built-in icon families and icons on the web at https://icons.expo.fyi/
function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>["name"];
  color: string;
}) {
  return <FontAwesome size={28} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const theme = useTheme();
  const { user } = useSession();

  const profileButtonData: ProfileButtonType = {
    image:
      user?.photoURL ??
      "https://images.pexels.com/photos/769772/pexels-photo-769772.jpeg",
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.blue10.val,
        tabBarInactiveTintColor: theme.gray9.val,
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        headerTitle: "FBLA",
        headerRight: () => <ProfileButton profileButton={profileButtonData} />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
          title: "Home",
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="calendar" color={color} />
          ),
          title: "Calendar",
        }}
      />
      <Tabs.Screen
        name="new-post"
        options={{
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="plus-square" color={color} />
          ),
          title: "New",
        }}
      />
      <Tabs.Screen
        name="resources"
        options={{
          tabBarIcon: ({ color }) => <TabBarIcon name="book" color={color} />,
          title: "Resources",
        }}
      />
      <Tabs.Screen
        name="chats"
        options={{
          tabBarIcon: ({ color }) => <TabBarIcon name="user" color={color} />,
          title: "Chats",
        }}
      />
    </Tabs>
  );
}
