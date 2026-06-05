import { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";

const GOOGLE_API_KEY = "AIzaSyDKDllMsD5IlMpMQhj4x0TbyiiRfneJZY0";

export default function MapScreen() {
  const [search, setSearch] = useState("");

  const [selectedLocation, setSelectedLocation] = useState({
    name: "Search a location",
    latitude: -6.7924,
    longitude: 39.2083,
  });

  const searchLocation = async () => {
    if (!search.trim()) return;

    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          search
        )}&key=${GOOGLE_API_KEY}`
      );

      const data = await response.json();

      if (data.results && data.results.length > 0) {
        const place = data.results[0];

        setSelectedLocation({
          name: place.formatted_address,
          latitude: place.geometry.location.lat,
          longitude: place.geometry.location.lng,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🗺️ SmartGeo Map</Text>

      <TextInput
        placeholder="Search location..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={searchLocation}
      >
        <Text style={styles.buttonText}>
          Search Location
        </Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          📍 Selected Location
        </Text>

        <Text>{selectedLocation.name}</Text>

        <Text>
          Latitude: {selectedLocation.latitude}
        </Text>

        <Text>
          Longitude: {selectedLocation.longitude}
        </Text>
      </View>

      <MapView
        style={styles.map}
        region={{
          latitude: selectedLocation.latitude,
          longitude: selectedLocation.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker
          coordinate={{
            latitude: selectedLocation.latitude,
            longitude: selectedLocation.longitude,
          }}
          title={selectedLocation.name}
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f5f7fa",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#007BFF",
  },

  searchInput: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#007BFF",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  map: {
    flex: 1,
    borderRadius: 10,
  },
});