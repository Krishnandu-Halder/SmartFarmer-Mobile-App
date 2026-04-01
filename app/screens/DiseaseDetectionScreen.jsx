// // app/screens/DiseaseDetectionScreen.jsx
// import React, { useState } from 'react';
// import { View, Text, Button, Image, Alert } from 'react-native';
// import * as ImagePicker from 'expo-image-picker';
// import { detectDisease } from '../services/Api';

// export default function DiseaseDetectionScreen() {
//   const [image, setImage] = useState(null);
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);

//   async function pickImage() {
//     const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (status !== 'granted') return Alert.alert('Permission required', 'Please allow access to photos.');
//     const res = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       quality: 0.6,
//       base64: false,
//     });
//     if (!res.cancelled) {
//       setImage(res.uri);
//       setResult(null);
//     }
//   }

//   async function openCamera() {
//     const { status } = await ImagePicker.requestCameraPermissionsAsync();
//     if (status !== 'granted') return Alert.alert('Permission required', 'Please allow camera access.');
//     const res = await ImagePicker.launchCameraAsync({ quality: 0.6 });
//     if (!res.cancelled) {
//       setImage(res.uri);
//       setResult(null);
//     }
//   }

//   async function submitImage() {
//     if (!image) return Alert.alert('No image', 'Please select or capture an image first.');
//     setLoading(true);
//     try {
//       const data = await detectDisease(image);
//       setResult(data);
//     } catch (err) {
//       console.error(err);
//       Alert.alert('Error', 'Failed to detect disease. Check your backend.');
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <View className="flex-1 p-4 bg-white mt-[300px]">
//       <Text className="text-xl font-bold mb-4">Disease Detection</Text>

//       <View className="flex-row space-x-2 mb-4">
//         <Button title="Pick Image" onPress={pickImage} />
//         <Button title="Open Camera" onPress={openCamera} />
//       </View>

//       {image && <Image source={{ uri: image }} style={{ width: '100%', height: 260, borderRadius: 8 }} />}

//       <View className="mt-4">
//         <Button title="Detect Disease" onPress={submitImage} disabled={loading} />
//       </View>

//       {loading && <Text className="mt-4">Detecting... please wait</Text>}

//       {result && (
//         <View className="mt-4 p-3 border rounded">
//           <Text className="font-bold">Prediction</Text>
//           <Text>{JSON.stringify(result, null, 2)}</Text>
//         </View>
//       )}
//     </View>
//   );
// }



import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import Ionicons from "react-native-vector-icons/Ionicons";
import { detectDisease } from "../services/Api";

export default function DiseaseDetectionScreen() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function pickImage() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      return Alert.alert("Permission required", "Please allow access to photos.");
    }
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!res.canceled) {
      setImage(res.assets[0].uri);
      setResult(null);
    }
  }

  async function openCamera() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      return Alert.alert("Permission required", "Please allow camera access.");
    }
    const res = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!res.canceled) {
      setImage(res.assets[0].uri);
      setResult(null);
    }
  }

  async function submitImage() {
    if (!image) return Alert.alert("No image", "Please select or capture an image first.");
    setLoading(true);
    try {
      const data = await detectDisease(image);
      setResult(data);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to detect disease. Check your backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View className="flex-1 bg-[#F1F8E9] p-6">
      {/* Title */}
      <View className="flex-row items-center mb-6">
        <Ionicons name="medkit" size={28} color="#C62828" />
        <Text className="ml-2 text-2xl font-bold text-[#B71C1C]">
          Disease Detection
        </Text>
      </View>

      {/* Buttons */}
      <View className="flex-row justify-between mb-6">
        <TouchableOpacity
          onPress={pickImage}
          className="flex-1 bg-green-700 py-3 rounded-xl items-center mr-2"
        >
          <Ionicons name="images" size={22} color="#fff" />
          <Text className="text-white font-semibold">Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={openCamera}
          className="flex-1 bg-blue-700 py-3 rounded-xl items-center ml-2"
        >
          <Ionicons name="camera" size={22} color="#fff" />
          <Text className="text-white font-semibold">Camera</Text>
        </TouchableOpacity>
      </View>

      {/* Preview */}
      {image && (
        <Image
          source={{ uri: image }}
          className="w-full h-64 rounded-2xl border border-green-300"
          resizeMode="cover"
        />
      )}

      {/* Detect Button */}
      <TouchableOpacity
        onPress={submitImage}
        disabled={loading}
        className="bg-red-600 py-3 rounded-xl items-center mt-6"
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-bold text-lg">
            Detect Disease
          </Text>
        )}
      </TouchableOpacity>

      {/* Result */}
      {result && (
        <View className="mt-6 bg-white p-5 rounded-2xl shadow-md border border-red-200">
          <View className="flex-row items-center mb-2">
            <Ionicons name="alert-circle" size={24} color="#C62828" />
            <Text className="ml-2 font-bold text-lg text-[#B71C1C]">
              Prediction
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

