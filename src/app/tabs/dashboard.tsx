import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";


export default function Dashboard() {
  const [location, setLocation] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<any>(null);

  const searchLocation = async (query: string) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&key=YOUR_API_KEY`
      );

      const data = await response.json();

      console.log(data);

      if (data.results && data.results.length > 0) {
        const place = data.results[0];

        setSelectedLocation(place);

        console.log("Location:", place.name);
        console.log(
          "Latitude:",
          place.geometry.location.lat
        );
        console.log(
          "Longitude:",
          place.geometry.location.lng
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>
        SmartGeo Dashboard
      </Text>

      <TextInput
        placeholder="Search location..."
        value={location}
        onChangeText={setLocation}
        style={styles.searchInput}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => searchLocation(location)}
      >
        <Text style={styles.buttonText}>
          Search Location
        </Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          📍 Selected Location
        </Text>

        {selectedLocation ? (
          <>
            <Text>
              Location: {selectedLocation.name}
            </Text>

            <Text>
              Latitude:{" "}
              {selectedLocation.geometry.location.lat}
            </Text>

            <Text>
              Longitude:{" "}
              {selectedLocation.geometry.location.lng}
            </Text>
          </>
        ) : (
          <Text>
            Search a location to view details
          </Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          📊 Economic Activity Summary
        </Text>

        <Text>Population Density: High</Text>
        <Text>Businesses: 245</Text>
        <Text>Markets: 12</Text>
        <Text>Economic Score: 8.5/10</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          🤖 AI Recommendation
        </Text>

        <Text>
          This area shows strong commercial activity
          and high customer traffic. Recommended for
          retail investment.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f5f7fa",
  },

  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#007BFF",
  },

  searchInput: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
});