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

const PemecahanMasalahScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pemecahan Masalah</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Aplikasi Tidak Merespon</Text>
        <Text style={styles.paragraph}>
          Coba tutup paksa aplikasi lalu buka kembali. Pastikan juga koneksi
          internet Anda stabil.
        </Text>

        <Text style={styles.sectionTitle}>Pembayaran Gagal</Text>
        <Text style={styles.paragraph}>
          Pastikan detail pembayaran yang Anda masukkan sudah benar. Jika masih
          gagal, coba gunakan metode pembayaran lain atau hubungi pusat bantuan.
        </Text>

        <Text style={styles.sectionTitle}>Lupa Kata Sandi</Text>
        <Text style={styles.paragraph}>
          Pada halaman Login, tekan tombol "Lupa Kata Sandi?" dan ikuti
          instruksi yang diberikan untuk mereset kata sandi Anda melalui email.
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

export default PemecahanMasalahScreen;
