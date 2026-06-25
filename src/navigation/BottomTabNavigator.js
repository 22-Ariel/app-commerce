import React from "react";
import { View, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";

import HomeScreen from "../screen/HomeScreen";
import CartScreen from "../screen/CartScreen";
import ProfileScreen from "../screen/ProfileScreen";

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarHideOnKeyboard: true, // Tambahkan baris ini
          tabBarIcon: ({ focused }) => (
            <View style={styles.iconContainer}>
              {focused ? (
                <View style={styles.activeIconWrapper}>
                  <Feather name="home" size={24} color="#000" />
                </View>
              ) : (
                <Feather name="home" size={24} color="#FFF" />
              )}
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.iconContainer}>
              <Feather
                name="shopping-cart"
                size={24}
                color={focused ? "#F6CFA8" : "#FFF"}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.iconContainer}>
              <Feather
                name="user"
                size={24}
                color={focused ? "#F6CFA8" : "#FFF"}
              />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: { backgroundColor: "#000", height: 70, borderTopWidth: 0 },
  iconContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  activeIconWrapper: {
    backgroundColor: "#FFF",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default BottomTabNavigator;
