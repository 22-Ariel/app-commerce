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

const AkunPesananScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Akun dan Pesanan</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Mengubah Profil</Text>
        <Text style={styles.paragraph}>
          Masuk ke halaman Profil, lalu tekan ikon pengaturan atau tombol "Edit
          Profil" untuk memperbarui informasi pribadi Anda.
        </Text>

        <Text style={styles.sectionTitle}>Melihat Riwayat Pesanan</Text>
        <Text style={styles.paragraph}>
          Semua riwayat transaksi Anda dapat dilihat pada menu "Pesanan Saya"
          di halaman Profil. Anda dapat memfilter pesanan berdasarkan statusnya.
        </Text>

        <Text style={styles.sectionTitle}>Cara Membayar Pesanan</Text>
        <Text style={styles.paragraph}>
          Untuk pesanan yang "Belum Bayar", tekan tombol "Bayar Sekarang" pada
          halaman "Pesanan Saya" untuk melanjutkan ke proses checkout.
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

export default AkunPesananScreen;