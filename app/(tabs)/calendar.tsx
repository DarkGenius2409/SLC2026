import Calendar from "@/components/Calendar";
import { eventConverter } from "@/lib/firebase/converters";
import { db } from "@/lib/firebase/firebase";
import type { Event as FirebaseEvent } from "@/lib/firebase/models";
import { EventDisplay } from "@/lib/firebase/types";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator } from "react-native";
import { View } from "tamagui";

export default function CalendarScreen() {
  const [events, setEvents] = useState<EventDisplay[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const eventsQuery = query(
          collection(db, "events"),
          orderBy("startDate", "asc")
        ).withConverter(eventConverter);

        const eventsSnapshot = await getDocs(eventsQuery);
        const eventsData: EventDisplay[] = [];

        eventsSnapshot.docs.forEach((docSnapshot) => {
          const firebaseEvent = docSnapshot.data() as FirebaseEvent;
          const startDate = firebaseEvent.startDate.toDate();

          // Transform to EventDisplay format
          const eventDisplay: EventDisplay = {
            ...firebaseEvent,
            id: docSnapshot.id,
            date: startDate.toISOString().split("T")[0],
            time: startDate.toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            }),
            title: firebaseEvent.name,
            name: firebaseEvent.name,
          };
          eventsData.push(eventDisplay);
        });

        setEvents(eventsData);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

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

  return <Calendar events={events} />;
}
