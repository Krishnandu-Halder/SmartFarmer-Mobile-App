// app/screens/HomeScreen.jsx
import React from 'react';
import { View, Text,ImageBackground, ScrollView, Image, TextInput, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import imageCrop1 from '../../assets/images/crops1.jpg'
import imageCrop2 from '../../assets/images/crop2.jpg'
import imageCropYield from '../../assets/images/crop-yield.png'
import imageCropGrowth from '../../assets/images/crop growth.jpg'
import imageCropCurrentPrice from '../../assets/images/crop current price chart.png'
import imageCropLocalDukan from '../../assets/images/local dukan.jpg'
import imagePlantDiagnosis from '../../assets/images/plant diagnosis.png'
import imageCameraIcon from '../../assets/images/camera icon.jpg'


export default function HomeScreen() {
    const { t } = useTranslation();
  return (
    <ScrollView className="flex-1 bg-[#F1F8E9] mt-[10px]">
      {/* Header */}
      <View className="p-4 ">
        <Text className="text-3xl font-bold">{t('Welcome back')}</Text>
        <Text className="text-3xl font-bold mb-4">Farmer</Text>
          <View className="flex-row items-center bg-white rounded-full px-4 py-3 mb-6 border border-gray-300 shadow-md">
          <TextInput
            placeholder="What would you like to explore?"
            className="flex-1 text-gray-900"
          />
          <TouchableOpacity>
            <Text className="text-blue-600 font-bold ml-2">🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Banner / Explore Features */}
      <View className="px-4 mb-6">
      <ImageBackground
        source={require('../../assets/images/banner.jpg')} 
        className="h-36 rounded-lg overflow-hidden justify-center items-center shadow-lg"
      >
        <View className="absolute inset-0 bg-black opacity-40" />
        <Text className="relative z-10 text-white text-2xl font-bold text-center">
          Explore Features{'\n'}Smart Farming
        </Text>
        <TouchableOpacity className="relative z-10 mt-2 bg-white px-4 py-2 rounded-full">
          <Text className="text-sm font-semibold">Get Started</Text>
        </TouchableOpacity>
      </ImageBackground>
    </View>

      {/* Get Recommendations */}
      <View className="px-4 mb-6">
        <Text className="text-2xl font-bold mb-3">Get Recommendations</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="space-x-4">
          <View className="w-40 bg-orange-200 mr-10  rounded-lg overflow-hidden">
            <Image
              source={imageCrop1}
              className="h-24 w-full"
            />
            <View className="p-2">
              <Text className="font-bold text-xl">API for crop analysis</Text>
              <Text className="text-sm  text-gray-600">Crop detection services</Text>
            </View>
          </View>
          <View className="w-40 bg-green-200 mr-10 rounded-lg overflow-hidden">
            <Image
              source={imageCrop2}
              className="h-24 w-full"
            />
            <View className="p-2">
              <Text className="font-bold text-xl">Disease detection</Text>
              <Text className="text-sm text-gray-600">Identify crop diseases</Text>
            </View>
          </View>
          <View className="w-40 bg-purple-300 mr-10  rounded-lg overflow-hidden">
            <Image
              source={imageCropGrowth}
              className="h-24 w-full"
            />
            <View className="p-2">
              <Text className="font-bold text-xl">Crop growth analysis</Text>
              <Text className="text-sm  text-gray-600">Crop detection services</Text>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Yield Prediction */}
      <View className="px-4 mb-6 ">
        <Text className="text-2xl font-bold mb-3">Yield Prediction</Text>
        <Image
          source={imageCropYield}
          className="h-60 w-full rounded-lg mb-5"
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="space-x-4">
          <View className="w-40  bg-yellow-200 mr-10 rounded-lg overflow-hidden">
            <Image
              source={imageCropCurrentPrice}
              className="h-24 w-full"
            />
            <View className="p-2">
              <Text className="font-bold">Current crop prices</Text>
              <Text className="text-sm text-gray-600">Price Finder</Text>
            </View>
          </View>
          <View className="w-40 bg-purple-200 rounded-lg overflow-hidden">
            <Image
              source={imageCropLocalDukan}
              className="h-24 w-full"
            />
            <View className="p-2">
              <Text className="font-bold">Local price insights</Text>
              <Text className="text-sm text-gray-600">Trending crops</Text>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Disease Detection */}
      <View className="px-4 mb-6">
        <Text className="text-2xl font-bold mb-4">Disease Detection</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="space-x-4">
          <View className="w-40 bg-gray-100 mr-10 rounded-lg overflow-hidden">
            <Image
              source={imagePlantDiagnosis}
              className="h-24 w-full"
            />
            <View className="p-2">
              <Text className="font-bold">Quick diagnosis</Text>
              <Text className="text-sm text-gray-600">Smart disease analysis</Text>
            </View>
          </View>
          <View className="w-40 bg-gray-100 rounded-lg overflow-hidden">
            <Image
              source={imageCameraIcon}
              className="h-[70px] w-full"
            />
            <View className="p-2">
              <Text className="font-bold">Upload leaf images</Text>
              <Text className="text-sm text-gray-600">Get treatment recommendations</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </ScrollView>
  );
}
