import { Stack } from "expo-router";
import "../global.css"

export default function RootLayout() {
  // Let the file-based router pick up route files (no children with component props here)
  return <Stack screenOptions={{ headerShown: false }} />;
}
