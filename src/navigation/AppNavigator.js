import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { View, StyleSheet } from "react-native";

// Import semua screen yang dibutuhkan
import SplashScreen from "../screen/SplashScreen";
import WelcomeScreen from "../screen/WelcomeScreen";
import LoginScreen from "../screen/LoginScreen";
import RegisterScreen from "../screen/RegisterScreen";
import ForgotPasswordScreen from "../screen/ForgotPasswordScreen";
import HomeScreen from "../screen/HomeScreen";
import ProductDetailScreen from "../screen/ProductDetailScreen";
import AromaCatalogScreen from "../screen/AromaCatalogScreen";
import CartScreen from "../screen/CartScreen";
import CheckoutScreen from "../screen/CheckoutScreen.js";
import EditProfileScreen from "../screen/EditProfileScreen.js";
import ProfileScreen from "../screen/ProfileScreen";
import SettingsScreen from "../screen/SettingsScreen";
import KeamananScreen from "../screen/KeamananScreen";
import NotificationScreen from "../screen/NotificationScreen"; // Pastikan path ini benar
import PetunjukPenggunaScreen from "../screen/PetunjukPenggunaScreen.js";
import PusatBantuanScreen from "../screen/PusatBantuanScreen.js";
import ArticleDetailScreen from "../screen/ArticleDetailScreen.js";
import HubungiKamiScreen from "../screen/HubungiKamiScreen.js";
import KebijakanKetentuanScreen from "../screen/KebijakanKetentuanScreen.js";
import AddressScreen from "../screen/AddressScreen.js";
import AddAddressScreen from "../screen/AddAddressScreen.js";
import PaymentScreen from "../screen/PaymentScreen.js";
import PesananSayaScreen from "../screen/PesananSayaScreen.js";
import OrderDetailScreen from "../screen/OrderDetailScreen.js";
import ReviewScreen from "../screen/ReviewScreen.js";
import ShippingScreen from "../screen/ShippingScreen.js"; // <-- Import ShippingScreen
import OrderSuccessScreen from "../screen/OrderSuccessScreen.js"; // <-- 1. Import halaman baru
import NavigasiFiturScreen from "../screen/NavigasiFiturScreen.js";
import AkunPesananScreen from "../screen/AkunPesananScreen.js";
import PemecahanMasalahScreen from "../screen/PemecahanMasalahScreen.js";
import { AddressProvider } from "../screen/AddressContext.js";
import GoogleLoginScreen from "../screen/GoogleLoginScreen.js";
import { UserProvider } from "../screen/UserContext.js"; // <-- 1. Import UserProvider
import { OrderProvider } from "../screen/OrderContext.js"; // Import OrderProvider
import { CheckoutProvider } from "../screen/CheckoutContext.js"; // Import CheckoutProvider
import FacebookLoginScreen from "../screen/FacebookLoginScreen.js";
import InstagramLoginScreen from "../screen/InstagramLoginScreen.js";
import GoogleAuthConfirmScreen from "../screen/GoogleAuthConfirmScreen.js";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack untuk tab Home (HomeScreen -> ProductDetailScreen)
const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeFeed" component={HomeScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="AromaCatalog" component={AromaCatalogScreen} />
    </Stack.Navigator>
  );
};

// Stack untuk tab Profile
const ProfileStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileView" component={ProfileScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="Orders" component={PesananSayaScreen} />
    </Stack.Navigator>
  );
};

// Bottom Tab Navigator utama
const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "HomeStack") {
            iconName = "home";
          } else if (route.name === "Cart") {
            iconName = "shopping-cart";
          } else if (route.name === "ProfileStack") {
            iconName = "user";
          }

          // Jika tab sedang aktif (focused), berikan gaya khusus
          if (focused) {
            return (
              <View style={styles.activeIconContainer}>
                <Feather name={iconName} size={26} color="#000" />
              </View>
            );
          }

          // Jika tidak aktif, tampilkan ikon standar
          return <Feather name={iconName} size={24} color="#FFF" />;
        },
      })}
    >
      <Tab.Screen
        name="HomeStack"
        component={HomeStack}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            // Mencegah perilaku default
            e.preventDefault();

            // Secara manual menavigasi dan mereset stack ke layar awal
            navigation.navigate("HomeStack", {
              screen: "HomeFeed",
            });
          },
        })}
      />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen
        name="ProfileStack"
        component={ProfileStack}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate("ProfileStack", {
              screen: "ProfileView",
            });
          },
        })}
      />
    </Tab.Navigator>
  );
};

// Navigator utama aplikasi
const AppNavigator = () => {
  return (
    <OrderProvider>
      <UserProvider>
        <AddressProvider>
          <CheckoutProvider>
            <NavigationContainer>
              <Stack.Navigator screenOptions={{ headerShown: false }}>
                {/* Stack untuk autentikasi */}
                <Stack.Screen name="Splash" component={SplashScreen} />
                <Stack.Screen name="Welcome" component={WelcomeScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Register" component={RegisterScreen} />
                <Stack.Screen name="GoogleLogin" component={GoogleLoginScreen} />
                <Stack.Screen
                  name="FacebookLogin"
                  component={FacebookLoginScreen}
                />
                <Stack.Screen
                  name="InstagramLogin"
                  component={InstagramLoginScreen}
                />
                <Stack.Screen
                  name="GoogleAuthConfirm"
                  component={GoogleAuthConfirmScreen}
                />
                <Stack.Screen
                  name="ForgotPassword"
                  component={ForgotPasswordScreen}
                />

                {/* Setelah login, arahkan ke MainApp */}
                <Stack.Screen name="MainApp" component={MainTabNavigator} />

                <Stack.Screen name="Settings" component={SettingsScreen} />
                <Stack.Screen name="Checkout" component={CheckoutScreen} />
                <Stack.Screen name="Keamanan" component={KeamananScreen} />
                <Stack.Screen
                  name="Notifications"
                  component={NotificationScreen}
                />
                <Stack.Screen
                  name="PetunjukPengguna"
                  component={PetunjukPenggunaScreen}
                />
                <Stack.Screen
                  name="PusatBantuan"
                  component={PusatBantuanScreen}
                />
                <Stack.Screen
                  name="ArticleDetail"
                  component={ArticleDetailScreen}
                />
                <Stack.Screen name="HubungiKami" component={HubungiKamiScreen} />
                <Stack.Screen
                  name="KebijakanKetentuan"
                  component={KebijakanKetentuanScreen}
                />
                <Stack.Screen name="Addresses" component={AddressScreen} />
                <Stack.Screen name="AddAddress" component={AddAddressScreen} />
                <Stack.Screen name="Payments" component={PaymentScreen} />
                <Stack.Screen name="PesananSaya" component={PesananSayaScreen} />
                <Stack.Screen name="Shipping" component={ShippingScreen} />
                <Stack.Screen
                  name="OrderSuccess"
                  component={OrderSuccessScreen}
                />
                <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
                <Stack.Screen name="Review" component={ReviewScreen} />
                <Stack.Screen
                  name="NavigasiFitur"
                  component={NavigasiFiturScreen}
                />
                <Stack.Screen name="AkunPesanan" component={AkunPesananScreen} />
                <Stack.Screen
                  name="PemecahanMasalah"
                  component={PemecahanMasalahScreen}
                />
              </Stack.Navigator>
            </NavigationContainer>
          </CheckoutProvider>
        </AddressProvider>
      </UserProvider>
    </OrderProvider>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: "#000",
    borderTopWidth: 0,
    elevation: 0,
  },
  activeIconContainer: {
    backgroundColor: "#FFF",
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    top: -15, // Mengangkat ikon ke atas
    elevation: 5,
  },
});

export default AppNavigator;
