import { Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import AppNavigator from './navigation/AppNavigator';
import Main from "./main.jsx"
import i18n from "./i18n/index"
import { I18nextProvider } from 'react-i18next';

export default function Index() {
  const router = useRouter();
  return (
    <>
    
      <I18nextProvider i18n={i18n}><Main/></I18nextProvider>
      
    </>
  );
}
