import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { getCropRecommendation } from "../services/Api";

export default function CropRecommendationScreen() {
  const [soil, setSoil] = useState("");
  const [rainfall, setRainfall] = useState("");
  const [temperature, setTemperature] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!soil || !rainfall || !temperature) {
      return alert("Please enter all fields.");
    }
    setLoading(true);
    try {
      const payload = { soil, rainfall, temperature };
      const data = await getCropRecommendation(payload);
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Could not fetch crop recommendation.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View className="flex-1 bg-[#F1F8E9] p-6">
      {/* Title */}
      <View className="flex-row items-center mb-6">
        <Ionicons name="leaf" size={28} color="#2E7D32" />
        <Text className="ml-2 text-2xl font-bold text-[#1B5E20]">
          Crop Recommendation
        </Text>
      </View>

      {/* Input Fields */}
      <TextInput
        placeholder="🌱 Soil Type (e.g. Clay, Sandy)"
        value={soil}
        onChangeText={setSoil}
        className="border border-green-700 bg-white p-3 rounded-xl mb-4"
      />
      <TextInput
        placeholder="☔ Rainfall (mm)"
        keyboardType="numeric"
        value={rainfall}
        onChangeText={setRainfall}
        className="border border-green-700 bg-white p-3 rounded-xl mb-4"
      />
      <TextInput
        placeholder="🌡️ Temperature (°C)"
        keyboardType="numeric"
        value={temperature}
        onChangeText={setTemperature}
        className="border border-green-700 bg-white p-3 rounded-xl mb-4"
      />

      {/* Button */}
      <TouchableOpacity
        onPress={handleSubmit}
        disabled={loading}
        className="bg-green-700 py-3 rounded-xl items-center"
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-bold text-lg">
            Get Recommendation
          </Text>
        )}
      </TouchableOpacity>

      {/* Result */}
      {result && (
        <View className="mt-6 bg-white p-5 rounded-2xl shadow-md border border-green-200">
          <View className="flex-row items-center mb-2">
            <Ionicons name="seedling" size={24} color="#2E7D32" />
            <Text className="ml-2 font-bold text-lg text-[#1B5E20]">
              Recommended Crop
            </Text>
          </View>
          <Text className="text-gray-700 text-base">
            {typeof result === "object"
              ? JSON.stringify(result, null, 2)
              : result}
          </Text>
        </View>
      )}
    </View>
  );
}
