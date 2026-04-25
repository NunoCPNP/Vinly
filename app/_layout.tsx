import "@/i18n";

import { AuthProvider } from "@/contexts/Auth";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Toaster } from "sonner-native";

SplashScreen.preventAutoHideAsync();

function RootLayout() {
  const [loaded] = useFonts({});

  if (loaded) {
    SplashScreen.hideAsync();
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="(auth)"
            options={{ headerShown: false, animation: "slide_from_bottom" }}
          />
          <Stack.Screen name="+not-found" />
        </Stack>
        <Toaster richColors={false} invert={true} />
      </AuthProvider>
    </GestureHandlerRootView>
  );
}

export default RootLayout;
