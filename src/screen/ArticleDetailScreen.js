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

const ArticleDetailScreen = ({ route, navigation }) => {
  // Ambil data artikel dari parameter navigasi
  const { article } = route.params;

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
        <Text style={styles.headerTitle} numberOfLines={1}>
          Detail Artikel
        </Text>
      </View>

      {/* 2. Konten Artikel */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.articleTitle}>{article.title}</Text>
        <Text style={styles.articleDate}>{article.date}</Text>
        <View style={styles.divider} />
        <Text style={styles.articleContent}>{article.description}</Text>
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
    backgroundColor: "#EDE8D0", // Warna yang sama dengan PusatBantuanScreen
    height: 80,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 60, // Beri ruang untuk judul agar tidak overlap
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    position: "relative",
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
  articleTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  articleDate: {
    fontSize: 14,
    color: "#777777",
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginBottom: 20,
  },
  articleContent: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333333",
  },
});

export default ArticleDetailScreen;
