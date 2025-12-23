import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from "react-native";
import { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { useItinerary } from "../context/ItineraryContext";
import { Colors } from "../constants/theme";
import {
  useFonts,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

export default function Plan() {
  const { addItinerary } = useItinerary();

  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<Date | null>(null);
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) return null;

  const handleSubmit = () => {
    if (!destination || !date || !time || !days) return;

    addItinerary({
      id: Date.now(),
      destination,
      dates: date.toDateString(),
      days,
      time: time.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      completed: false,
      status: "planned",
    });

    router.push("/itinerary");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Plan Your Trip</Text>

      <View style={styles.box}>
        <Text style={styles.label}>Destination</Text>
        <TextInput
          style={styles.input}
          placeholder="Paris, France"
          placeholderTextColor={Colors.textMuted}
          onChangeText={setDestination}
        />
      </View>

      <View style={styles.box}>
        <Text style={styles.label}>Date</Text>
        <Pressable onPress={() => setShowDate(true)}>
          <Text style={styles.inputText}>
            {date ? date.toDateString() : "Select date"}
          </Text>
        </Pressable>
      </View>

      {showDate && (
        <DateTimePicker
          value={date || new Date()}
          mode="date"
          onChange={(_, d) => {
            setShowDate(false);
            if (d) setDate(d);
          }}
        />
      )}

      <View style={styles.box}>
        <Text style={styles.label}>Time</Text>
        <Pressable onPress={() => setShowTime(true)}>
          <Text style={styles.inputText}>
            {time
              ? time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
              : "Select time"}
          </Text>
        </Pressable>
      </View>

      {showTime && (
        <DateTimePicker
          value={time || new Date()}
          mode="time"
          onChange={(_, t) => {
            setShowTime(false);
            if (t) setTime(t);
          }}
        />
      )}

      <View style={styles.box}>
        <Text style={styles.label}>Number of Days</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="5"
          placeholderTextColor={Colors.textMuted}
          onChangeText={setDays}
        />
      </View>

      <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
        <Text style={styles.btnText}>Add to Explore</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 20 },
  header: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    color: Colors.textPrimary,
    marginBottom: 20,
  },
  box: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: Colors.textMuted,
    marginBottom: 6,
  },
  input: {
    fontSize: 15,
    color: Colors.textPrimary,
  },
  inputText: {
    fontSize: 15,
    color: Colors.textMuted,
  },
  btn: {
    backgroundColor: Colors.primary,
    padding: 18,
    borderRadius: 24,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: {
    fontFamily: "Inter_700Bold",
    color: "#1E1E1E",
  },
});
