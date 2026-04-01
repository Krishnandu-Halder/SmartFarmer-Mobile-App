import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";

import HomeScreen from "../screens/HomeScreen";
import CropRecommendationScreen from "../screens/CropRecommendationScreen";
import DiseaseDetectionScreen from "../screens/DiseaseDetectionScreen";
import YieldFinderScreen from "../screens/YieldFinderScreen";
import PriceFinderScreen from "../screens/PriceFinderScreen";
import VoiceAssistantScreen from "../screens/VoiceAssistantScreen";


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#2E7D32",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          backgroundColor: "#F1F8E9",
          borderTopWidth: 0,
          height: 70,
          paddingBottom: 80,
          paddingTop: 10,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = "home";
          } else if (route.name === "CropRecs") {
            iconName = "leaf";
          } else if (route.name === "Disease") {
            iconName = "bug";
          } else if (route.name === "Yield") {
            iconName = "bar-chart";
          } else if (route.name === "Prices") {
            iconName = "cash";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="CropRecs"
        component={CropRecommendationScreen}
        options={{ title: "Crops" }}
      />
      <Tab.Screen
        name="Disease"
        component={DiseaseDetectionScreen}
        options={{ title: "Diseases" }}
      />
      <Tab.Screen
        name="Yield"
        component={YieldFinderScreen}
        options={{ title: "Yield" }}
      />
      <Tab.Screen
        name="Prices"
        component={PriceFinderScreen}
        options={{ title: "Prices" }}
      />
    </Tab.Navigator>
  );
}

// ✅ Keep only one default export
export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#2E7D32" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold", fontSize: 20 },
        headerTitleAlign: "center",
        headerLeft: () => (
          <Ionicons
            name="menu"
            size={26}
            color="#fff"
            style={{ marginLeft: 15 }}
            onPress={() => {
              console.log("Hamburger clicked!");
            }}
          />
        ),
      }}
    >
      <Stack.Screen
        name="Main"
        component={MainTabs}
        options={{ title: "🌾 Smart Farmer" }}
      />
      <Stack.Screen
        name="VoiceAssistant"
        component={VoiceAssistantScreen}
        options={{ title: "Voice Assistant" }}
        style={{ marginBottom: 100 }}
      />
    </Stack.Navigator>
  );
}
