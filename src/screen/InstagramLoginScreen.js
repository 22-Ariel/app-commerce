import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const InstagramLoginScreen = ({ navigation }) => {
  const handleInstagramSignIn = async () => {
    // Simulasi mendapatkan data pengguna dari Instagram
    const simulatedUser = {
      name: "Jane Smith",
      email: "jane.smith@example.com",
      photoUrl: "https://i.pravatar.cc/150?u=jane", // URL gambar avatar acak
    };

    // Navigasi ke halaman konfirmasi dengan membawa data pengguna
    navigation.navigate("GoogleAuthConfirm", { user: simulatedUser });
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      {/* Tombol Kembali */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Feather name="arrow-left" size={24} color="#57404C" />
      </TouchableOpacity>

      {/* Konten Utama */}
      <View style={styles.mainContent}>
        {/* Bagian Atas: Ilustrasi & Logo */}
        <View style={styles.topContainer}>
          <LinearGradient
            colors={["#833ab4", "#fd1d1d", "#fcb045"]}
            style={styles.iconBackground}
          >
            <MaterialCommunityIcons
              name="instagram"
              size={40}
              color="#FFFFFF"
            />
          </LinearGradient>
          <Text style={styles.logoText}>AuraLuna</Text>
          <Text style={styles.tagline}>Connect with Instagram.</Text>
        </View>

        {/* Bagian Tengah: Tombol Aksi */}
        <View style={styles.actionContainer}>
          <TouchableOpacity onPress={handleInstagramSignIn}>
            <LinearGradient
              colors={["#833ab4", "#fd1d1d", "#fcb045"]}
              start={{ x: 0.0, y: 1.0 }}
              end={{ x: 1.0, y: 1.0 }}
              style={styles.instagramButton}
            >
              <MaterialCommunityIcons
                name="instagram"
                size={24}
                color="#FFFFFF"
              />
              <Text style={styles.instagramButtonText}>
                Masuk dengan Instagram
              </Text>
            </LinearGradient>
          </TouchableOpacity>
          <Text style={styles.supportText}>
            Login cepat dan aman menggunakan akun Instagram Anda.
          </Text>
        </View>
      </View>

      {/* Bagian Bawah: Syarat & Ketentuan */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Dengan masuk, Anda menyetujui{" "}
          <Text style={styles.linkText}>Syarat & Ketentuan</Text> serta{" "}
          <Text style={styles.linkText}>Kebijakan Privasi</Text>
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F2E9",
    justifyContent: "space-between",
  },
  backButton: {
    position: "absolute",
    top: 60,
    left: 20,
    zIndex: 10,
    padding: 10,
  },
  mainContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  topContainer: {
    alignItems: "center",
    marginBottom: 60,
  },
  iconBackground: {
    width: 70,
    height: 70,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontSize: 32,
    fontWeight: "300",
    letterSpacing: 4,
    color: "#57404C",
    marginTop: 16,
  },
  tagline: {
    fontSize: 16,
    color: "#A99985",
    marginTop: 4,
  },
  actionContainer: {
    width: "100%",
    alignItems: "center",
  },
  instagramButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    width: "100%",
    gap: 12,
  },
  instagramButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  supportText: {
    fontSize: 13,
    color: "#A99985",
    marginTop: 16,
    textAlign: "center",
  },
  footer: {
    paddingHorizontal: 40,
    paddingBottom: 40,
  },
  footerText: {
    fontSize: 12,
    color: "#A99985",
    textAlign: "center",
    lineHeight: 18,
  },
  linkText: {
    fontWeight: "bold",
    color: "#8C7D6B",
  },
});

export default InstagramLoginScreen;
