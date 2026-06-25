import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

// Data dummy untuk artikel bantuan
const helpArticles = [
  {
    id: "1",
    title: "Bagaimana cara melacak pesanan saya?",
    description:
      "Anda dapat melacak status pesanan Anda secara real-time melalui menu 'Riwayat Pesanan' di halaman profil Anda.",
    date: "Diperbarui 2 hari lalu",
  },
  {
    id: "2",
    title: "Kebijakan pengembalian barang",
    description:
      "Pelajari syarat dan ketentuan untuk pengembalian produk, termasuk batas waktu dan kondisi barang yang diterima.",
    date: "Diperbarui 1 minggu lalu",
  },
  {
    id: "3",
    title: "Opsi pembayaran yang tersedia",
    description:
      "Kami menerima berbagai metode pembayaran, termasuk transfer bank, kartu kredit, dan dompet digital.",
    date: "Diperbarui 1 bulan lalu",
  },
];

// Komponen untuk setiap item artikel
const ArticleItem = ({ title, description, date, onPress }) => (
  <TouchableOpacity style={styles.articleItem} onPress={onPress}>
    <Feather
      name="file-text"
      size={20}
      color="#B76A2A"
      style={styles.articleIcon}
    />
    <View style={styles.textContainer}>
      <Text style={styles.articleTitle}>{title}</Text>
      <Text style={styles.articleDescription}>{description}</Text>
      <Text style={styles.articleDate}>{date}</Text>
    </View>
  </TouchableOpacity>
);

const PusatBantuanScreen = ({ navigation }) => {
  const renderArticle = ({ item }) => (
    <ArticleItem
      {...item}
      onPress={() => navigation.navigate("ArticleDetail", { article: item })}
    />
  );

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
        <Text style={styles.headerTitle}>Pusat Bantuan</Text>
      </View>

      {/* 2. Konten Utama */}
      <FlatList
        data={helpArticles}
        renderItem={renderArticle}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <Text style={styles.sectionTitle}>Artikel Terbaru</Text>
        }
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      />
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
  // ScrollView
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  // Section Title
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000000",
    marginTop: 30,
    marginBottom: 20,
  },
  // Article Item
  articleItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 28,
  },
  articleIcon: {
    marginRight: 16,
    marginTop: 2, // Sedikit penyesuaian agar align dengan baris pertama teks
  },
  textContainer: {
    flex: 1,
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: "600", // semibold
    color: "#000000",
    marginBottom: 4,
  },
  articleDescription: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 20,
    marginBottom: 6,
  },
  articleDate: {
    fontSize: 13,
    color: "#777777",
  },
});

export default PusatBantuanScreen;
