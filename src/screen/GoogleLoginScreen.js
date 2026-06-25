import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

// URL untuk logo Google
const GOOGLE_LOGO_URL =
  "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg";

const GoogleLoginScreen = ({ navigation }) => {
  // --- Placeholder untuk fungsi login Google ---
  // Implementasi nyata akan menggunakan library seperti 'expo-auth-session'
  const handleGoogleSignIn = async () => {
    // Simulasi mendapatkan data pengguna dari Google
    const simulatedUser = {
      name: "Greta Annelise",
      email: "greta.annelise@example.com",
      photoUrl: "https://i.pravatar.cc/150?u=greta", // URL gambar avatar acak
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
          <Feather name="wind" size={48} color="#D4BCA4" />
          <Text style={styles.logoText}>AuraLuna</Text>
          <Text style={styles.tagline}>Find your peace.</Text>
        </View>

        {/* Bagian Tengah: Tombol Aksi */}
        <View style={styles.actionContainer}>
          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogleSignIn}
          >
            <Image
              source={{ uri: GOOGLE_LOGO_URL }}
              style={styles.googleLogo}
            />
            <Text style={styles.googleButtonText}>Masuk dengan Google</Text>
          </TouchableOpacity>
          <Text style={styles.supportText}>
            Login cepat dan aman menggunakan akun Google
          </Text>

          <TouchableOpacity
            style={styles.emailButton}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.emailButtonText}>Masuk dengan Email</Text>
          </TouchableOpacity>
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
    backgroundColor: "#F7F2E9", // Warna cream lembut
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
  logoText: {
    fontSize: 32,
    fontWeight: "300", // Font lebih tipis untuk kesan elegan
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
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  googleLogo: {
    width: 22,
    height: 22,
    marginRight: 12,
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  supportText: {
    fontSize: 13,
    color: "#A99985",
    marginTop: 16,
    textAlign: "center",
  },
  emailButton: {
    marginTop: 24,
  },
  emailButtonText: {
    fontSize: 15,
    color: "#57404C",
    fontWeight: "500",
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

export default GoogleLoginScreen;
