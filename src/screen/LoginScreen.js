import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform, // Hapus SafeAreaView dari sini
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, AntDesign, MaterialCommunityIcons } from "@expo/vector-icons";

const logoAsset = require("../../assets/images/auraluna-logo.png");

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.scrollView}>
          <StatusBar barStyle="dark-content" backgroundColor="#D8C098" />

          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            >
              <Feather name="arrow-left" size={28} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Logo */}
          <Image source={logoAsset} style={styles.logo} />

          {/* Form Card */}
          <View style={styles.formCard}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#B8B8B8"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your password"
                placeholderTextColor="#B8B8B8"
                secureTextEntry={!isPasswordVisible}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                style={styles.eyeIcon}
              >
                <Feather
                  name={isPasswordVisible ? "eye" : "eye-off"}
                  size={22}
                  color="#888"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.forgotPasswordContainer}
              onPress={() => navigation.navigate("ForgotPassword")} // Navigasi ke halaman baru
            >
              <MaterialCommunityIcons
                name="help-circle-outline"
                size={16}
                color="#5B5B8F"
              />
              <Text style={styles.forgotPasswordText}> Forgot password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.signInButton}
              onPress={() => navigation.replace("MainApp")}
            >
              <Text style={styles.signInButtonText}>Sign In</Text>
            </TouchableOpacity>
          </View>

          {/* Social Login */}
          <TouchableOpacity
            style={styles.googleButton}
            onPress={() => navigation.navigate("GoogleLogin")}
          >
            <AntDesign
              name="google" // Ikon tetap sama
              size={22} // Sedikit diperbesar agar seimbang
              color="#db4437"
              style={styles.buttonIcon} // Menggunakan style flexbox
            />
            <Text style={styles.googleButtonText}>Continue With Google</Text>
          </TouchableOpacity>

          <View style={styles.socialIconsContainer}>
            <TouchableOpacity
              style={styles.socialIcon}
              onPress={() => navigation.navigate("FacebookLogin")}
            >
              <MaterialCommunityIcons
                name="facebook"
                size={30}
                color="#1877F2"
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialIcon}
              onPress={() => navigation.navigate("InstagramLogin")}
            >
              <MaterialCommunityIcons
                name="instagram"
                size={30}
                color="#E1306C"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <Text style={styles.registerLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#D8C098" },
  container: { flex: 1 },
  scrollView: {
    flexGrow: 1,
    alignItems: "center",
    paddingBottom: 40,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-start",
    paddingHorizontal: 18,
    paddingTop: 10,
  },
  backButton: {
    padding: 5,
  },
  logo: {
    width: 140,
    height: 140,
    resizeMode: "contain",
    marginTop: 10,
    marginBottom: 20,
  },
  formCard: {
    width: "85%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  label: {
    width: "100%",
    fontSize: 15,
    color: "rgba(0,0,0,0.8)",
    marginBottom: 8,
  },
  input: {
    width: "100%",
    height: 50,
    borderColor: "#D9D9D9",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 20,
    fontSize: 14,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    borderColor: "#D9D9D9",
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 20,
  },
  passwordInput: {
    flex: 1,
    height: 50,
    paddingHorizontal: 14,
    fontSize: 14,
  },
  signInButton: {
    width: "100%",
    backgroundColor: "#000000",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    // marginBottom: 15, // Dihapus karena jarak diatur oleh forgotPasswordContainer
  },
  signInButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },
  forgotPasswordContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: "#5B5B8F",
    textDecorationLine: "underline",
    fontSize: 14,
  },
  googleButton: {
    flexDirection: "row",
    width: "85%",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 30,
    paddingVertical: 14, // Sedikit disesuaikan
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
  },
  eyeIcon: {
    padding: 12,
  },
  buttonIcon: {
    marginRight: 10, // Memberi jarak antara ikon dan teks
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
  },
  socialIconsContainer: {
    flexDirection: "row",
    marginTop: 40,
    width: "60%",
    justifyContent: "space-around",
  },
  socialIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D9D9D9",
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },
  registerText: {
    fontSize: 14,
    color: "#666",
  },
  registerLink: {
    fontSize: 14,
    color: "#5B5B8F",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});

export default LoginScreen;
