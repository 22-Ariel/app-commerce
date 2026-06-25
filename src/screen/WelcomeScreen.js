import React from "react";
import {
  View,
  Text,
  Image,
  StatusBar,
  TouchableOpacity,
  StyleSheet,
} from "react-native"; // Hapus SafeAreaView dari sini
import { SafeAreaView } from "react-native-safe-area-context";

// Path ke aset logo Anda
const logoAsset = require("../../assets/images/auraluna-logo.png");

const WelcomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.topContent}>
        {/* Card Logo */}
        <View style={styles.logoCard}>
          <Image source={logoAsset} style={styles.logoImage} />
        </View>

        {/* Heading & Subtitle */}
        <View style={styles.textContainer}>
          <Text style={styles.heading}>Mulai ceritamu</Text>
          <Text style={styles.subtitle}>Satu nyala, sejuta ketenangan</Text>
        </View>
      </View>
      {/* Tombol CTA */}
      <TouchableOpacity
        style={styles.ctaButton}
        onPress={() => navigation.navigate("Login")} // Navigasi ke LoginScreen
      >
        <Text style={styles.ctaButtonText}>Start Now</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "space-between", // Mendorong konten ke atas dan bawah
    paddingBottom: 50, // Memberi jarak dari bawah
  },
  topContent: {
    alignItems: "center",
    paddingTop: 70, // Memberi jarak dari atas
  },
  logoCard: {
    width: 220,
    height: 220,
    backgroundColor: "#F7C6C6",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 0, // Sudut tajam
  },
  logoImage: {
    width: 180,
    height: 180,
    resizeMode: "contain",
  },
  textContainer: {
    marginTop: 40,
    alignItems: "center",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#7D7D7D",
  },
  ctaButton: {
    backgroundColor: "#FF9083",
    width: "80%",
    paddingVertical: 15,
    borderRadius: 30, // Membuat bentuk pill
    alignItems: "center",
  },
  ctaButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default WelcomeScreen;
