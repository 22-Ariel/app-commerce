import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

// Data untuk setiap section
const settingsData = {
  account: [
    { icon: "edit-3", label: "Edit profile" },
    { icon: "shield", label: "Keamanan" },
    { icon: "bell", label: "Notifications" },
    { icon: "book-open", label: "Petunjuk Pengguna" },
  ],
  support: [
    { icon: "help-circle", label: "Pusat Bantuan" },
    { icon: "phone-call", label: "Hubungi Kami" },
    { icon: "file-text", label: "Kebijakan ketentuan" },
    { icon: "star", label: "Tulis ulasan" },
  ],
  actions: [
    { icon: "alert-triangle", label: "Report a problem" },
    { icon: "trash-2", label: "Hapus akun" },
    { icon: "log-out", label: "Keluar akun" },
  ],
};

// Komponen untuk setiap item di list
const SettingsItem = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.itemContainer} onPress={onPress}>
    <Feather name={icon} size={22} color="#5A5A5A" style={styles.itemIcon} />
    <Text style={styles.itemText}>{label}</Text>
  </TouchableOpacity>
);

// Komponen untuk setiap section
const SettingsSection = ({ title, items, navigation }) => (
  <View style={styles.sectionContainer}>
    <Text style={styles.sectionTitle}>{title.toUpperCase()}</Text>
    {items.map((item, index) => {
      const handlePress = () => {
        if (item.label === "Keamanan") {
          navigation.navigate("Keamanan");
        } else if (item.label === "Notifications") {
          navigation.navigate("Notifications");
        } else if (item.label === "Petunjuk Pengguna") {
          navigation.navigate("PetunjukPengguna");
        } else if (item.label === "Pusat Bantuan") {
          navigation.navigate("PusatBantuan");
        } else if (item.label === "Hubungi Kami") {
          navigation.navigate("HubungiKami");
        } else if (item.label === "Kebijakan ketentuan") {
          navigation.navigate("KebijakanKetentuan");
        } else if (item.label === "Keluar akun") {
          Alert.alert(
            "Keluar Akun",
            "Apakah Anda yakin ingin keluar?",
            [
              {
                text: "Batal",
                style: "cancel",
              },
              {
                text: "Keluar",
                onPress: () =>
                  navigation.reset({ index: 0, routes: [{ name: "Login" }] }),
                style: "destructive",
              },
            ]
          );
        } else {
          Alert.alert("Navigasi", `Menuju ke halaman ${item.label}`);
        }
      };

      return (
        <SettingsItem
          key={index}
          icon={item.icon}
          label={item.label}
          onPress={handlePress}
        />
      );
    })}
  </View>
);

const SettingsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      {/* 2. Content Body */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <SettingsSection
          title="Account"
          items={settingsData.account}
          navigation={navigation}
        />
        <SettingsSection
          title="Support & About"
          items={settingsData.support}
          navigation={navigation}
        />
        <SettingsSection
          title="Actions"
          items={settingsData.actions}
          navigation={navigation}
        />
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center", // Untuk menengahkan judul
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 10,
    height: 60,
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 24,
    padding: 5,
    zIndex: 1,
    alignSelf: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600", // semibold
    color: "#000000",
  },
  // ScrollView
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingHorizontal: 24,
    paddingBottom: 100, // Memberi ruang dari bottom nav
  },
  // Section
  sectionContainer: {
    marginTop: 32, // Spacing atas dari item terakhir
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600", // semibold
    color: "#000000",
    marginBottom: 14, // Spacing bawah sebelum list item pertama
  },
  // List Item
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24, // Spacing antar item
  },
  itemIcon: {
    marginRight: 16, // Spacing ikon ke teks
  },
  itemText: {
    fontSize: 16,
    color: "rgba(0,0,0,0.9)", // Hitam dengan sedikit opacity
  },
});

export default SettingsScreen;
