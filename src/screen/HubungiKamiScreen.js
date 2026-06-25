import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

// Komponen untuk setiap item kontak
const ContactItem = ({ icon, title, subtitle, onPress }) => (
  <TouchableOpacity style={styles.contactItem} onPress={onPress}>
    <Feather name={icon} size={24} color="#B76A2A" style={styles.contactIcon} />
    <View style={styles.textContainer}>
      <Text style={styles.contactTitle}>{title}</Text>
      <Text style={styles.contactSubtitle}>{subtitle}</Text>
    </View>
    <Feather name="chevron-right" size={22} color="#777" />
  </TouchableOpacity>
);

const HubungiKamiScreen = ({ navigation }) => {
  // Fungsi untuk membuka link (email, telepon, dll.)
  const handleLinkPress = (url) => {
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert("Error", `Tidak dapat membuka URL: ${url}`);
      }
    });
  };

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
        <Text style={styles.headerTitle}>Hubungi Kami</Text>
      </View>

      {/* 2. Konten Utama */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.pageDescription}>
          Punya pertanyaan atau butuh bantuan? Tim kami siap membantu Anda.
        </Text>

        <ContactItem
          icon="mail"
          title="Email Support"
          subtitle="support@auraluna.com"
          onPress={() => handleLinkPress("mailto:support@auraluna.com")}
        />
        <ContactItem
          icon="phone"
          title="Call Center"
          subtitle="+62 812 3456 7890"
          onPress={() => handleLinkPress("tel:+6281234567890")}
        />
        <ContactItem
          icon="instagram"
          title="Instagram"
          subtitle="@auraluna.id"
          onPress={() =>
            handleLinkPress("https://www.instagram.com/auraluna.id")
          }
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
  pageDescription: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 22,
  },
  // Item Kontak
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#EFEFEF",
  },
  contactIcon: {
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  contactSubtitle: {
    fontSize: 14,
    color: "#777",
    marginTop: 2,
  },
});

export default HubungiKamiScreen;
