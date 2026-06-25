import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useUser } from "./UserContext"; // <-- 1. Import useUser

// Komponen untuk setiap item menu
const MenuItem = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <Feather name={icon} size={22} color="#333" style={styles.menuIcon} />
    <Text style={styles.menuLabel}>{label}</Text>
    <Feather name="chevron-right" size={22} color="#BDBDBD" />
  </TouchableOpacity>
);

// Komponen untuk section menu
const MenuSection = ({ title, items, navigation }) => (
  <View style={styles.sectionContainer}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.card}>
      {items.map((item, index) => (
        <MenuItem
          key={index}
          icon={item.icon}
          label={item.label}
          onPress={() => {
            // Pastikan target ada sebelum navigasi
            if (item.target) {
              navigation.navigate(item.target);
            }
          }}
        />
      ))}
    </View>
  </View>
);

const ProfileScreen = ({ navigation }) => {
  const { user } = useUser(); // <-- 2. Ambil data pengguna dari context

  const menuData = {
    main: [
      { icon: "package", label: "Pesanan Saya", target: "Orders" },
      { icon: "map-pin", label: "Alamat Pengiriman", target: "Addresses" },
      { icon: "credit-card", label: "Metode Pembayaran", target: "Payments" },
    ],
    support: [
      { icon: "help-circle", label: "Pusat Bantuan", target: "PusatBantuan" },
      { icon: "phone", label: "Hubungi Kami", target: "HubungiKami" },
      {
        icon: "book-open",
        label: "Petunjuk Pengguna",
        target: "PetunjukPengguna",
      },
      { icon: "shield", label: "Privasi Data", target: "KebijakanKetentuan" },
      {
        icon: "file-text",
        label: "Syarat & Ketentuan",
        target: "KebijakanKetentuan",
      },
    ],
    settings: [{ icon: "bell", label: "Notifikasi", target: "Notifications" }],
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil Saya</Text>
        </View>

        {/* 2. Informasi Pengguna */}
        <View style={styles.userInfoContainer}>
          <Image
            source={{ uri: user.profileImage }} // <-- 3. Gunakan gambar dari context
            style={styles.profilePic}
          />
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate("EditProfile")}
          >
            <Text style={styles.editButtonText}>Edit Profil</Text>
          </TouchableOpacity>
        </View>

        {/* Menu Sections */}
        <MenuSection
          title="Menu Utama"
          items={menuData.main}
          navigation={navigation}
        />
        <MenuSection
          title="Bantuan & Informasi"
          items={menuData.support}
          navigation={navigation}
        />
        <MenuSection
          title="Pengaturan"
          items={menuData.settings}
          navigation={navigation}
        />

        {/* Tombol Logout */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() =>
            Alert.alert(
              "Keluar Akun",
              "Apakah Anda yakin ingin keluar dari akun ini?",
              [
                {
                  text: "Batal",
                  style: "cancel",
                },
                {
                  text: "Keluar",
                  onPress: () =>
                    navigation.reset({ index: 0, routes: [{ name: "Login" }] }),
                  style: "destructive",
                },
              ]
            )
          }
        >
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7EEDF", // Pastel cream background
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  // Header
  header: {
    backgroundColor: "#EDE5D7",
    marginHorizontal: -24, // Agar background full-width
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  // User Info
  userInfoContainer: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 10,
  },
  profilePic: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  userName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 15,
    color: "#666",
    marginBottom: 16,
  },
  editButton: {
    backgroundColor: "#FFF",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  editButtonText: {
    color: "#000",
    fontWeight: "bold",
  },
  // Menu Section
  sectionContainer: {
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#888",
    textTransform: "uppercase",
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  menuIcon: {
    marginRight: 16,
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  // Logout Button
  logoutButton: {
    marginTop: 28,
    backgroundColor: "#FFF",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFE2E2",
  },
  logoutButtonText: {
    color: "#D9534F",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ProfileScreen;
