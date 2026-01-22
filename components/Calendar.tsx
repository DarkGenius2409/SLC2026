import { EventDisplay } from "@/lib/firebase/types";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable } from "react-native";
import { Card, ScrollView, Text, View } from "tamagui";

type CalendarProps = {
  events: EventDisplay[];
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function Calendar({ events }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const router = useRouter();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate(new Date(year, month + (direction === "next" ? 1 : -1), 1));
  };

  const getEventsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;
    return events.filter((event) => event.date === dateStr);
  };

  const handleDatePress = (day: number) => {
    const dayEvents = getEventsForDate(day);
    if (dayEvents.length > 0) {
      // Navigate to first event or show events list
      router.push(`/events/${dayEvents[0].id}`);
    }
  };

  const renderCalendarDays = () => {
    const days = [];
    const currentDay = new Date().getDate();
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<View key={`empty-${i}`} width="14.28%" aspectRatio={1} />);
    }

    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getEventsForDate(day);
      const isToday =
        day === currentDay && month === currentMonth && year === currentYear;
      const hasEvents = dayEvents.length > 0;
      const primaryEventColor = dayEvents[0]?.color;

      days.push(
        <Pressable
          key={day}
          onPress={() => handleDatePress(day)}
          style={{ width: "14.28%" }}
        >
          <View
            aspectRatio={1}
            alignItems="center"
            justifyContent="center"
            borderRadius="$2"
            backgroundColor={
              isToday
                ? "$blue5"
                : hasEvents && primaryEventColor
                  ? primaryEventColor + "33"
                  : "transparent"
            }
            borderWidth={isToday ? 2 : 0}
            borderColor="$blue10"
            margin="$0.5"
          >
            <Text
              fontSize="$3"
              fontWeight={isToday ? "bold" : "normal"}
              color={
                isToday
                  ? "$blue10"
                  : hasEvents && primaryEventColor
                    ? primaryEventColor
                    : "$color"
              }
            >
              {day}
            </Text>
            {hasEvents && (
              <View position="absolute" bottom={2} flexDirection="row" gap={2}>
                {dayEvents.slice(0, 3).map((event) => (
                  <View
                    key={event.id}
                    width={4}
                    height={4}
                    borderRadius={2}
                    backgroundColor={event.color}
                  />
                ))}
                {dayEvents.length > 3 && (
                  <Text fontSize="$1" color="$gray10">
                    +{dayEvents.length - 3}
                  </Text>
                )}
              </View>
            )}
          </View>
        </Pressable>
      );
    }

    return days;
  };

  const selectedDateEvents = events.filter((event) => {
    const eventDate = new Date(event.date);
    return eventDate.getMonth() === month && eventDate.getFullYear() === year;
  });

  return (
    <View flex={1} backgroundColor="$background">
      {/* Calendar Header */}
      <View
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        padding="$4"
        backgroundColor="white"
        borderBottomWidth={1}
        borderColor="$gray5"
      >
        <Pressable onPress={() => navigateMonth("prev")}>
          <FontAwesome name="chevron-left" size={20} color="#666" />
        </Pressable>
        <Text fontSize="$6" fontWeight="bold">
          {MONTHS[month]} {year}
        </Text>
        <Pressable onPress={() => navigateMonth("next")}>
          <FontAwesome name="chevron-right" size={20} color="#666" />
        </Pressable>
      </View>

      {/* Day Names */}
      <View
        flexDirection="row"
        paddingHorizontal="$2"
        paddingVertical="$2"
        backgroundColor="white"
      >
        {DAYS.map((day) => (
          <View key={day} width="14.28%" alignItems="center">
            <Text fontSize="$2" fontWeight="600" color="$gray10">
              {day}
            </Text>
          </View>
        ))}
      </View>

      {/* Calendar Grid */}
      <View
        flexDirection="row"
        flexWrap="wrap"
        padding="$2"
        backgroundColor="white"
        borderBottomWidth={1}
        borderColor="$gray5"
      >
        {renderCalendarDays()}
      </View>

      {/* Events List for Current Month */}
      <ScrollView flex={1} padding="$4">
        <Text fontSize="$6" fontWeight="bold" marginBottom="$3">
          Events in {MONTHS[month]}
        </Text>
        {selectedDateEvents.length === 0 ? (
          <Text color="$gray10">No events scheduled this month.</Text>
        ) : (
          selectedDateEvents.map((event) => (
            <Pressable
              key={event.id}
              onPress={() => router.push(`/events/${event.id}`)}
            >
              <Card
                marginBottom="$3"
                padding="$4"
                backgroundColor="white"
                borderRadius="$4"
                borderLeftWidth={4}
                borderLeftColor={event.color}
                pressStyle={{ scale: 0.98, opacity: 0.8 }}
              >
                <View flexDirection="row" alignItems="center" marginBottom="$2">
                  <View
                    width={12}
                    height={12}
                    borderRadius={6}
                    backgroundColor={event.color}
                    marginRight="$2"
                  />
                  <Text fontSize="$5" fontWeight="bold" flex={1}>
                    {event.title || event.name}
                  </Text>
                </View>
                <Text fontSize="$3" color="$gray10" marginBottom="$1">
                  {new Date(event.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                  })}
                  {" • "}
                  {event.time}
                </Text>
                <Text fontSize="$3" color="$gray10">
                  📍 {event.location}
                </Text>
              </Card>
            </Pressable>
          ))
        )}
      </ScrollView>
    </View>
  );
}
