import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const GoogleAuthConfirmScreen = ({ route, navigation }) => {
  // Dapatkan data pengguna dari parameter navigasi (disimulasikan)
  const { user } = route.params;

  const handleConfirm = () => {
    // Lanjutkan ke aplikasi utama, ganti stack agar tidak bisa kembali ke halaman ini
    navigation.replace("MainApp");
  };

  const handleSwitchAccount = () => {
    // Kembali ke layar login sebelumnya untuk memilih akun lain
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Konfirmasi Akun</Text>
        <Text style={styles.subtitle}>
          Anda akan masuk ke AuraLuna menggunakan akun ini.
        </Text>

        {/* Card Info Akun */}
        <View style={styles.accountCard}>
          <Image source={{ uri: user.photoUrl }} style={styles.avatar} />
          <View style={styles.accountInfo}>
            <Text style={styles.accountName}>{user.name}</Text>
            <Text style={styles.accountEmail}>{user.email}</Text>
          </View>
        </View>

        {/* Tombol Aksi */}
        <TouchableOpacity style={styles.primaryButton} onPress={handleConfirm}>
          <Text style={styles.primaryButtonText}>
            Lanjutkan sebagai {user.name.split(" ")[0]}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={handleSwitchAccount}
        >
          <Text style={styles.secondaryButtonText}>Gunakan Akun Lain</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F2E9",
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 40,
  },
  accountCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    width: "100%",
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  accountInfo: {
    flex: 1,
  },
  accountName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  accountEmail: {
    fontSize: 14,
    color: "#777",
  },
  primaryButton: {
    backgroundColor: "#57404C",
    paddingVertical: 15,
    borderRadius: 30,
    width: "100%",
    alignItems: "center",
    marginBottom: 15,
  },
  primaryButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryButtonText: {
    color: "#57404C",
    fontSize: 15,
    fontWeight: "500",
  },
});

export default GoogleAuthConfirmScreen;
