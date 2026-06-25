import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const MenuItem = ({ icon, title, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.iconContainer}>
      <Feather name={icon} size={22} color="#57404C" />
    </View>
    <Text style={styles.menuItemText}>{title}</Text>
    <Feather name="chevron-right" size={22} color="#BDBDBD" />
  </TouchableOpacity>
);

const PetunjukPenggunaScreen = ({ navigation }) => {
  const handleGoHome = () => {
    // Navigasi ke tab Home dan reset stack-nya
    navigation.navigate("MainApp", {
      screen: "HomeStack",
      params: { screen: "HomeFeed" },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Petunjuk Pengguna</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <MenuItem
          icon="navigation"
          title="Navigasi dan Fitur"
          onPress={() => navigation.navigate("NavigasiFitur")}
        />
        <MenuItem
          icon="user"
          title="Akun dan Pesanan"
          onPress={() => navigation.navigate("AkunPesanan")}
        />
        <MenuItem
          icon="tool"
          title="Pemecahan Masalah"
          onPress={() => navigation.navigate("PemecahanMasalah")}
        />
      </ScrollView>

      {/* Tombol Kembali ke Beranda yang lebih estetik */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.goHomeButton} onPress={handleGoHome}>
          <Feather name="home" size={20} color="#FFFFFF" />
          <Text style={styles.goHomeButtonText}>Kembali ke Beranda</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7EEDF" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#EDE5D7",
    borderBottomWidth: 1,
    borderBottomColor: "#DCDCDC",
  },
  backButton: { position: "absolute", left: 20, zIndex: 1 },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
  },
  scrollContent: {
    paddingBottom: 100, // Memberi ruang untuk footer
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 30, // Padding untuk safe area bawah
    backgroundColor: "#F7EEDF", // Warna background utama
  },
  goHomeButton: {
    backgroundColor: "#57404C", // Warna tema gelap
    paddingVertical: 15,
    borderRadius: 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10, // Jarak antara ikon dan teks
  },
  goHomeButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default PetunjukPenggunaScreen;
