import { eventConverter } from "@/lib/firebase/converters";
import { db } from "@/lib/firebase/firebase";
import type { Event as FirebaseEvent } from "@/lib/firebase/models";
import { EventDisplay } from "@/lib/firebase/types";
import { FontAwesome } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { View, Text, ScrollView, Card, Button, Separator } from "tamagui";
import { ActivityIndicator } from "react-native";

const EventDetails = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [event, setEvent] = useState<EventDisplay | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      if (!id || typeof id !== "string") return;
      
      try {
        const eventRef = doc(db, "events", id).withConverter(eventConverter);
        const eventDoc = await getDoc(eventRef);
        if (eventDoc.exists()) {
          const firebaseEvent = eventDoc.data() as FirebaseEvent;
          
          // Transform to EventDisplay format
          const startDate = firebaseEvent.startDate.toDate();
          const eventDisplay: EventDisplay = {
            ...firebaseEvent,
            date: startDate.toISOString().split("T")[0],
            time: startDate.toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            }),
            title: firebaseEvent.name, // Alias for compatibility
            name: firebaseEvent.name,
          };
          setEvent(eventDisplay);
        }
      } catch (error) {
        console.error("Error fetching event:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) {
    return (
      <View flex={1} alignItems="center" justifyContent="center" backgroundColor="$background">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!event) {
    return (
      <View flex={1} alignItems="center" justifyContent="center" backgroundColor="$background" padding="$5">
        <Text fontSize="$6" fontWeight="bold" marginBottom="$2">
          Event not found
        </Text>
        <Button onPress={() => router.back()} marginTop="$3">
          <Text color="white">Go Back</Text>
        </Button>
      </View>
    );
  }

  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <ScrollView flex={1} backgroundColor="$background">
      {/* Header with colored accent */}
      <View
        height={120}
        backgroundColor={event.color + "33"}
        borderLeftWidth={6}
        borderLeftColor={event.color}
        padding="$4"
        justifyContent="flex-end"
      >
        <View
          flexDirection="row"
          alignItems="center"
          marginBottom="$2"
        >
          <View
            width={16}
            height={16}
            borderRadius={8}
            backgroundColor={event.color}
            marginRight="$2"
          />
          <Text
            fontSize="$2"
            fontWeight="600"
            color={event.color}
            textTransform="uppercase"
          >
            {event.category}
          </Text>
        </View>
        <Text fontSize="$9" fontWeight="bold" color="$color">
          {event.name}
        </Text>
      </View>

      {/* Event Details */}
      <Card margin="$4" padding="$4" backgroundColor="white" borderRadius="$4">
        {/* Date & Time */}
        <View flexDirection="row" alignItems="center" marginBottom="$4">
          <View
            width={48}
            height={48}
            borderRadius={24}
            backgroundColor={event.color + "25"}
            alignItems="center"
            justifyContent="center"
            marginRight="$3"
          >
            <FontAwesome name="calendar" size={20} color={event.color} />
          </View>
          <View flex={1}>
            <Text fontSize="$2" color="$gray10" marginBottom="$1">
              Date & Time
            </Text>
            <Text fontSize="$4" fontWeight="600">
              {formattedDate}
            </Text>
            <Text fontSize="$3" color="$gray10" marginTop="$1">
              {event.time}
            </Text>
          </View>
        </View>

        <Separator marginVertical="$3" />

        {/* Location */}
        <View flexDirection="row" alignItems="center" marginBottom="$4">
          <View
            width={48}
            height={48}
            borderRadius={24}
            backgroundColor={event.color + "25"}
            alignItems="center"
            justifyContent="center"
            marginRight="$3"
          >
            <FontAwesome name="map-marker" size={20} color={event.color} />
          </View>
          <View flex={1}>
            <Text fontSize="$2" color="$gray10" marginBottom="$1">
              Location
            </Text>
            <Text fontSize="$4" fontWeight="600">
              {event.location}
            </Text>
          </View>
        </View>

        <Separator marginVertical="$3" />

        {/* Description */}
        <View marginTop="$2">
          <Text fontSize="$2" color="$gray10" marginBottom="$2">
            Description
          </Text>
          <Text fontSize="$4" lineHeight="$6" color="$color">
            {event.description}
          </Text>
        </View>
      </Card>

      {/* Action Buttons */}
      <View paddingHorizontal="$4" paddingBottom="$4" gap="$3">
        <Button
          backgroundColor={event.color}
          borderRadius="$4"
          paddingVertical="$4"
        >
          <Text color="white" fontSize="$4" fontWeight="600">
            Add to Calendar
          </Text>
        </Button>
        <Button
          variant="outlined"
          borderColor={event.color}
          borderRadius="$4"
          paddingVertical="$4"
        >
          <Text color={event.color} fontSize="$4" fontWeight="600">
            Share Event
          </Text>
        </Button>
      </View>
    </ScrollView>
  );
};

export default EventDetails;

