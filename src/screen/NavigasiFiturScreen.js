import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const NavigasiFiturScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Navigasi dan Fitur</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Penggunaan Tab Bar</Text>
        <Text style={styles.paragraph}>
          Gunakan tab bar di bagian bawah layar untuk berpindah antar halaman
          utama: Beranda, Keranjang, dan Profil.
        </Text>

        <Text style={styles.sectionTitle}>Mencari Produk</Text>
        <Text style={styles.paragraph}>
          Anda dapat mencari produk melalui kolom pencarian di halaman Beranda
          atau menjelajahi katalog aroma yang tersedia.
        </Text>

        <Text style={styles.sectionTitle}>Melihat Detail Produk</Text>
        <Text style={styles.paragraph}>
          Tekan pada gambar atau nama produk untuk melihat detail lengkap,
          termasuk deskripsi, harga, dan ulasan dari pengguna lain.
        </Text>
      </ScrollView>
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
  },
  backButton: { position: "absolute", left: 20, zIndex: 1 },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#57404C",
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 22,
    color: "#333",
  },
});

export default NavigasiFiturScreen;
