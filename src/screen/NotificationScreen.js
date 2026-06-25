import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

// Data dummy untuk notifikasi
const recentNotifications = [
  {
    id: "1",
    icon: "file-text",
    title: "Pesanan #AL321 Dikonfirmasi",
    time: "Baru saja",
    description: "Pesanan lilin aromaterapi Anda telah berhasil dikonfirmasi.",
  },
  {
    id: "2",
    icon: null,
    title: "Diskon Spesial Natal!",
    time: "1 jam lalu",
    description:
      "Nikmati diskon 20% untuk semua produk. Berlaku hingga 25 Des.",
  },
  {
    id: "3",
    icon: null,
    title: "Pesanan #AL321 Dikirim",
    time: "3 jam lalu",
    description:
      "Pesanan Anda sedang dalam perjalanan menuju alamat tujuan. Lacak pengiriman Anda sekarang.",
  },
];

// Komponen untuk setiap item notifikasi
const NotificationItem = ({ icon, title, time, description }) => (
  <View style={styles.notificationItem}>
    <View style={styles.notificationHeader}>
      <View style={styles.notificationTitleContainer}>
        {icon && (
          <Feather
            name={icon}
            size={22}
            color="rgba(0,0,0,0.85)"
            style={styles.notificationIcon}
          />
        )}
        <Text style={styles.notificationTitle}>{title}</Text>
      </View>
      <Text style={styles.notificationTime}>{time}</Text>
    </View>
    <Text style={styles.notificationDescription}>{description}</Text>
  </View>
);

// Komponen untuk baris pengaturan dengan toggle
const SettingToggleRow = ({ icon, label, value, onValueChange }) => (
  <View style={styles.settingRow}>
    <View style={styles.settingLabelContainer}>
      {icon && (
        <Feather
          name={icon}
          size={22}
          color="rgba(0,0,0,0.85)"
          style={styles.settingIcon}
        />
      )}
      <Text style={styles.settingLabel}>{label}</Text>
    </View>
    <Switch
      trackColor={{ false: "#C8C8C8", true: "#000000" }}
      thumbColor={"#FFFFFF"}
      ios_backgroundColor="#C8C8C8"
      onValueChange={onValueChange}
      value={value}
    />
  </View>
);

const NotificationScreen = ({ navigation }) => {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [smsEnabled, setSmsEnabled] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header Custom */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifikasi</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        {/* A. Judul Section */}
        <Text style={styles.sectionTitle}>Notifikasi Terbaru</Text>

        {/* B. List Notifikasi */}
        {recentNotifications.map((item) => (
          <NotificationItem key={item.id} {...item} />
        ))}

        {/* C. Section Pengaturan Umum */}
        <View style={styles.settingsCard}>
          <Text style={styles.cardTitle}>Pengaturan Umum Notifikasi</Text>
          <SettingToggleRow
            icon="bell"
            label="Notifikasi Push"
            value={pushEnabled}
            onValueChange={setPushEnabled}
          />
          <SettingToggleRow
            label="Notifikasi Email"
            value={emailEnabled}
            onValueChange={setEmailEnabled}
          />
          <SettingToggleRow
            label="Notifikasi SMS"
            value={smsEnabled}
            onValueChange={setSmsEnabled}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  // Header
  header: {
    backgroundColor: "#EDE7D0",
    height: 80,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  backButton: { position: "absolute", left: 24, padding: 5 },
  headerTitle: { fontSize: 22, fontWeight: "600", color: "#000000" },
  // ScrollView
  scrollView: { flex: 1 },
  scrollViewContent: { paddingHorizontal: 24, paddingBottom: 40 },
  // Section Title
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 32,
    marginBottom: 20,
  },
  // Notification Item
  notificationItem: { marginBottom: 28 },
  notificationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  notificationTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  notificationIcon: { marginRight: 8 },
  notificationTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#000",
    flexShrink: 1,
  },
  notificationTime: { fontSize: 14, color: "#6C6C6C", marginLeft: 8 },
  notificationDescription: { fontSize: 15, color: "#555555", lineHeight: 21 },
  // Settings Card
  settingsCard: {
    backgroundColor: "#D9D9D9",
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 24,
    marginTop: 12, // 40px from last item's bottom margin
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 20,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  settingLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingIcon: {
    marginRight: 10,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "500",
  },
});

export default NotificationScreen;
