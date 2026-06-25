import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Ganti dengan path logo Anda. Sebaiknya gunakan PNG transparan.
const logoAsset = require("../../assets/images/auraluna-logo.png"); // <-- PERHATIAN: Ganti dengan path aset logo Anda

const SplashScreen = ({ navigation }) => {
  // Efek ini akan berjalan sekali saat komponen dimuat
  useEffect(() => {
    // Atur timer untuk pindah ke halaman lain setelah 3 detik
    const timer = setTimeout(() => {
      // Mengarahkan ke rute 'Home' yang terdaftar di App.js
      navigation.replace("Welcome"); // <-- Diubah ke WelcomeScreen
    }, 3000); // 3 detik

    // Membersihkan timer jika komponen di-unmount sebelum waktunya habis
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FBECEC" />

      <View style={styles.logoBox}>
        <Image source={logoAsset} style={styles.logoImage} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FBECEC", // Warna background utama (light pale pink)
    alignItems: "center", // Menengahkan konten secara horizontal
    justifyContent: "center", // Menengahkan konten secara vertikal
  },
  logoBox: {
    width: 220,
    height: 220,
    backgroundColor: "#F7C9C9", // Warna card/kotak logo (pink pastel)
    borderRadius: 0, // Sudut kotak polos tanpa radius
    justifyContent: "center", // Menengahkan isi (logo & teks) secara vertikal di dalam box
    alignItems: "center", // Menengahkan isi (logo & teks) secara horizontal di dalam box
    padding: 20, // Padding internal
  },
  logoImage: {
    width: 180, // Ukuran disesuaikan agar pas di dalam kotak
    height: 180, // Ukuran disesuaikan agar pas di dalam kotak
    resizeMode: "contain", // Memastikan logo tidak terdistorsi
  },
  brandText: {
    fontSize: 34,
    color: "#393737", // Warna teks (hitam keabu-abuan)
    // CATATAN: Untuk font custom 'handwritten/script', Anda perlu menambahkannya ke project.
    // Contoh: fontFamily: 'Your-Script-Font-Name',
  },
});

export default SplashScreen;
