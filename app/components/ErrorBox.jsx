
import React from 'react';
import { View, Text } from 'react-native';

export default function ErrorBox({ message }) {
  return (
    <View className="p-4 bg-red-100 border border-red-400 rounded-md">
      <Text className="text-red-600">{message || "Something went wrong"}</Text>
    </View>
  );
}
