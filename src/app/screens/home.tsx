import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>SmartGeo Investment</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Explore investment opportunities in Zanzibar
      </Text>

      {/* Buttons */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/")}
      >
        <Text style={styles.buttonText}>Open Map</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonOutline}
        onPress={() => router.push("/")}
      >
        <Text style={styles.buttonOutlineText}>View Recommendations</Text>
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logout}
        onPress={() => router.replace("/auth/login")}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 40,
    color: "#666",
  },

  // Primary button
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  // Secondary button
  buttonOutline: {
    borderWidth: 1,
    borderColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonOutlineText: {
    color: "#007BFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  // Logout
  logout: {
    marginTop: 20,
  },
  logoutText: {
    textAlign: "center",
    color: "red",
    fontWeight: "bold",
  },
});