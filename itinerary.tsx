import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useItinerary } from "../context/ItineraryContext";
import { Colors } from "../constants/theme";
import {
  useFonts,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

export default function Itinerary() {
  const { itineraries, toggleComplete } = useItinerary();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) return null;

  const progressMap = {
    planned: 30,
    ongoing: 60,
    completed: 100,
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Your Itineraries</Text>

      {itineraries.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.destination}>{item.destination}</Text>
            <Text style={styles.badge}>{item.status.toUpperCase()}</Text>
          </View>

          <Text style={styles.detail}>{item.dates} • {item.days}</Text>
          <Text style={styles.detail}>⏰ {item.time}</Text>

          <View style={styles.track}>
            <View
              style={[
                styles.fill,
                { width: `${progressMap[item.status]}%` },
              ]}
            />
          </View>

          <TouchableOpacity
            style={styles.action}
            onPress={() => toggleComplete(item.id)}
          >
            <Text style={styles.actionText}>
              {item.completed ? "Completed" : "Mark as Completed"}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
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
  card: {
    backgroundColor: Colors.surface,
    padding: 20,
    borderRadius: 22,
    marginBottom: 18,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  destination: {
    fontFamily: "Inter_700Bold",
    fontSize: 18,
    color: Colors.textPrimary,
  },
  badge: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    color: Colors.primary,
  },
  detail: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: Colors.textMuted,
    marginTop: 6,
  },
  track: {
    height: 6,
    backgroundColor: "#1F2933",
    borderRadius: 6,
    marginTop: 14,
  },
  fill: {
    height: "100%",
    backgroundColor: Colors.primary,
    borderRadius: 6,
  },
  action: {
    backgroundColor: Colors.secondary,
    padding: 12,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 16,
  },
  actionText: {
    fontFamily: "Inter_600SemiBold",
    color: "#1E1E1E",
  },
});
