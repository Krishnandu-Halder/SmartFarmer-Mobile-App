// app/screens/PriceFinderScreen.jsx
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Dimensions, Alert } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { getPrice } from "../services/Api";

export default function PriceFinderScreen() {
  const [crop, setCrop] = useState("");
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchPrices() {
    if (!crop) return Alert.alert("Missing crop", "Please enter a crop name.");
    setLoading(true);
    try {
      const data = await getPrice(crop);
      /**
       * Expected backend format:
       * { prices: [{ date: "2025-09-01", price: 1500 }, { date: "2025-09-02", price: 1550 }, ...] }
       */
      if (!data || !data.prices) {
        return Alert.alert("No data", "No price data found for this crop.");
      }
      setPrices(data.prices);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to fetch prices. Check backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View className="flex-1 bg-[#F1F8E9] p-6">
      {/* Title */}
      <Text className="text-2xl font-bold text-green-800 mb-4">Crop Price Finder</Text>

      {/* Input */}
      <TextInput
        placeholder="Enter crop name (e.g. Wheat)"
        value={crop}
        onChangeText={setCrop}
        className="border border-green-400 rounded-lg px-4 py-2 bg-white mb-4"
      />

      {/* Button */}
      <TouchableOpacity
        onPress={fetchPrices}
        disabled={loading}
        className="bg-green-700 py-3 rounded-xl items-center"
      >
        <Text className="text-white font-bold text-lg">
          {loading ? "Fetching..." : "Find Prices"}
        </Text>
      </TouchableOpacity>

      {/* Chart */}
      {prices.length > 0 && (
        <View className="mt-6 bg-white p-4 rounded-2xl shadow-md">
          <Text className="text-lg font-bold text-green-700 mb-2">
            {crop} Price Trends
          </Text>
          <LineChart
            data={{
              labels: prices.map((p) => p.date.slice(5)), // MM-DD
              datasets: [{ data: prices.map((p) => p.price) }],
            }}
            width={Dimensions.get("window").width - 60}
            height={220}
            yAxisSuffix="₹"
            chartConfig={{
              backgroundColor: "#E8F5E9",
              backgroundGradientFrom: "#A5D6A7",
              backgroundGradientTo: "#66BB6A",
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(34, 85, 34, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: { r: "5", strokeWidth: "2", stroke: "#2E7D32" },
            }}
            style={{ borderRadius: 16 }}
          />
        </View>
      )}
    </View>
  );
}
