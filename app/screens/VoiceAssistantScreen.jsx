// app/screens/VoiceAssistantScreen.jsx
import React, { useState } from 'react';
import { View, Button, Text, TextInput, Alert } from 'react-native';
import * as Speech from 'expo-speech';

export default function VoiceAssistantScreen() {
  const [text, setText] = useState('');

  function speak() {
    if (!text) return Alert.alert('Enter text', 'Type something for the assistant to speak.');
    Speech.speak(text);
  }

  return (
    <View className="flex-1 p-4 bg-white">
      <Text className="text-xl font-bold mb-4">Voice Assistant (TTS)</Text>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Type something or paste backend response"
        className="border p-2 rounded mb-3"
      />
      <Button title="Speak Text" onPress={speak} />
      <View className="mt-3">
        <Text className="text-sm text-gray-600">
          Note: This screen demonstrates Text-to-Speech (TTS). For speech-to-text (STT), integrate `react-native-voice` (native) or use a cloud STT (Google/AssemblyAI) and send to backend.
        </Text>
      </View>
    </View>
  );
}
