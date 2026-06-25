import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

// Data dummy untuk riwayat login
const loginHistory = [
  {
    id: "1",
    device: "Samsung Galaxy A52",
    location: "Jakarta, Indonesia",
    time: "Hari Ini, 10:30 AM",
  },
  {
    id: "2",
    device: "Windows Desktop",
    location: "Bandung, Indonesia",
    time: "Kemarin, 09:15 PM",
  },
];

// Komponen untuk card riwayat login
const DeviceCard = ({ device, location, time }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <Text style={styles.cardTitle}>{device}</Text>
      <Text style={styles.cardTime}>{time}</Text>
    </View>
    <Text style={styles.cardSubtitle}>{location}</Text>
  </View>
);

const KeamananScreen = ({ navigation }) => {
  const [is2faEnabled, setIs2faEnabled] = useState(true);

  const toggleSwitch = () => setIs2faEnabled((previousState) => !previousState);

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header Custom */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Keamanan</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        {/* A. Bagian Autentifikasi Dua Faktor */}
        <View style={styles.toggleRow}>
          <Feather name="shield" size={24} color="rgba(0,0,0,0.9)" />
          <View style={styles.toggleTextContainer}>
            <Text style={styles.toggleTitle}>Autentifikasi Dua faktor</Text>
            <Text style={styles.toggleSubtitle}>
              {is2faEnabled ? "Aktif" : "Tidak Aktif"}
            </Text>
          </View>
          <Switch
            trackColor={{ false: "#767577", true: "#000000" }}
            thumbColor={"#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch}
            value={is2faEnabled}
          />
        </View>

        {/* B. Judul Section */}
        <Text style={styles.sectionTitle}>Riwayat Login Perangkat</Text>

        {/* C. List Riwayat Login */}
        {loginHistory.map((item) => (
          <DeviceCard
            key={item.id}
            device={item.device}
            location={item.location}
            time={item.time}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  // Header
  header: {
    backgroundColor: "#EDE7D0",
    height: 80,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 24,
    padding: 5,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#000000",
  },
  // ScrollView
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  // Toggle Section
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 32,
  },
  toggleTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  toggleTitle: {
    fontSize: 17,
    fontWeight: "500",
    color: "#000",
  },
  toggleSubtitle: {
    fontSize: 14,
    color: "#7A7A7A",
  },
  // Section Title
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 40,
    marginBottom: 12,
  },
  // Device Card
  card: {
    backgroundColor: "#D9D9D9",
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "500",
    color: "#000",
  },
  cardTime: {
    fontSize: 14,
    color: "#333",
  },
  cardSubtitle: {
    fontSize: 15,
    color: "#333",
  },
});

export default KeamananScreen;
