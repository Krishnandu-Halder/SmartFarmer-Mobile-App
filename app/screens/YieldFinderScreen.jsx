
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView className="flex-1 bg-white px-4 py-6">

      <View className="items-center mb-6">
        <Image
          source={require('../../assets/images/smart-farmer.png')} 
          className="w-full h-50 mb-3"
          resizeMode="contain"
        />
        <Text className="text-2xl font-bold text-green-800">Smart Farmer</Text>
        <Text className="text-base text-gray-600 mt-1">
          Your AI-powered farming assistant
        </Text>
      </View>

      {/* Quick Action Buttons */}
      <View className="flex-row flex-wrap justify-between">
        <TouchableOpacity
          className="w-[48%] bg-green-100 p-5 rounded-2xl mb-4 items-center shadow"
          onPress={() => navigation.navigate('CropRecommendation')}
        >
          <Image
            source={require('../../assets/images/transparency_12056987.png')}
            className="w-12 h-12 mb-2"
            resizeMode="contain"
          />
          <Text className="text-lg font-semibold text-green-700">Crop Recommendation</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="w-[48%] bg-yellow-100 p-5 rounded-2xl mb-4 items-center shadow"
          onPress={() => navigation.navigate('DiseaseDetection')}
        >
          <Image
            source={require('../../assets/images/research_1705260.png')}
            className="w-12 h-12 mb-2"
            resizeMode="contain"
          />
          <Text className="text-lg font-semibold text-yellow-700">Disease Detection</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="w-[48%] bg-blue-100 p-5 rounded-2xl mb-4 items-center shadow"
          onPress={() => navigation.navigate('PriceFinder')}
        >
          <Image
            source={require('../../assets/images/money.png')}
            className="w-12 h-12 mb-2"
            resizeMode="contain"
          />
          <Text className="text-lg font-semibold text-blue-700">Price Finder</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="w-[48%] bg-purple-100 p-5 rounded-2xl mb-4 items-center shadow"
          onPress={() => navigation.navigate('YieldFinder')}
        >
          <Image
            source={require('../../assets/images/plant.png')}
            className="w-12 h-12 mb-2"
            resizeMode="contain"
          />
          <Text className="text-lg font-semibold text-purple-700">Yield Prediction</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View className="mt-6 items-center">
        <Text className="text-gray-500 text-sm">🌱 Empowering Farmers with AI</Text>
      </View>
    </ScrollView>
  );
}
