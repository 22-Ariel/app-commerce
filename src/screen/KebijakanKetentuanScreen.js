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

const Section = ({ title, content }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <Text style={styles.sectionContent}>{content}</Text>
  </View>
);

const KebijakanKetentuanScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kebijakan & Ketentuan</Text>
      </View>

      {/* 2. Konten Kebijakan */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.lastUpdated}>
          Terakhir diperbarui: 1 Oktober 2023
        </Text>

        <Section
          title="1. Penggunaan Aplikasi"
          content="Dengan mengunduh atau menggunakan aplikasi Auraluna, Anda secara otomatis menyetujui syarat dan ketentuan ini. Pastikan Anda membacanya dengan saksama sebelum menggunakan aplikasi. Anda tidak diizinkan untuk menyalin, atau memodifikasi aplikasi, bagian mana pun dari aplikasi, atau merek dagang kami dengan cara apa pun."
        />

        <Section
          title="2. Privasi Pengguna"
          content="Privasi Anda sangat penting bagi kami. Kebijakan Privasi kami menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda. Dengan menggunakan aplikasi kami, Anda menyetujui pengumpulan dan penggunaan informasi sesuai dengan kebijakan privasi kami."
        />

        <Section
          title="3. Pembelian dan Pembayaran"
          content="Semua transaksi yang dilakukan melalui aplikasi diatur oleh syarat pembayaran yang berlaku pada saat pembelian. Kami berhak untuk menolak atau membatalkan pesanan apa pun dengan alasan apa pun, termasuk batasan ketersediaan produk atau kesalahan dalam deskripsi atau harga produk."
        />

        <Section
          title="4. Perubahan pada Ketentuan"
          content="Kami dapat memperbarui Syarat dan Ketentuan kami dari waktu ke waktu. Dengan demikian, Anda disarankan untuk meninjau halaman ini secara berkala untuk setiap perubahan. Kami akan memberitahu Anda tentang perubahan apa pun dengan memposting Syarat dan Ketentuan baru di halaman ini."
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
    backgroundColor: "#EDE8D0",
    height: 80,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backButton: {
    position: "absolute",
    left: 24,
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
  },
  // Konten
  scrollContent: {
    padding: 24,
  },
  lastUpdated: {
    fontSize: 13,
    color: "#777",
    textAlign: "center",
    marginBottom: 30,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#000",
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22,
  },
});

export default KebijakanKetentuanScreen;
