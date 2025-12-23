import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { router } from "expo-router";
import { Colors } from "../constants/theme";
import {
  useFonts,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_800ExtraBold,
} from "@expo-google-fonts/inter";

export default function Home() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_800ExtraBold,
  });

  if (!fontsLoaded) return null;

  return (
    <ImageBackground
      source={require("../../assets/images/travel-bg.jpg")}
      style={styles.container}
      resizeMode="cover"
    >
      {/* Dark overlay for readability */}
      <View style={styles.overlay} />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.brand}>Tour-ed</Text>

        <Text style={styles.tagline}>
          Smart Trip Itinerary Planner
        </Text>

        <View style={styles.divider} />

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/plan")}
        >
          <Text style={styles.buttonText}>Plan Your Trip</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Plan • Explore • Experience
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.background,
    opacity: 0.88, // 👈 controls darkness
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  brand: {
    fontSize: 42,
    fontFamily: "Inter_800ExtraBold",
    color: Colors.textPrimary,
    letterSpacing: 1,
  },

  tagline: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: Colors.textMuted,
    marginTop: 12,
    marginBottom: 30,
  },

  divider: {
    width: 80,
    height: 2,
    backgroundColor: Colors.primary,
    marginBottom: 30,
    opacity: 0.7,
  },

  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 18,
    paddingHorizontal: 46,
    borderRadius: 24,
  },

  buttonText: {
    color: "#1E1E1E",
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
  },

  footerText: {
    marginTop: 40,
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: Colors.textMuted,
    letterSpacing: 1,
  },
});
