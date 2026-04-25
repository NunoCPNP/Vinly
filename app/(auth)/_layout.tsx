import { COLORS } from "@/constants/colors";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

function AuthLayout() {
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      edges={["top"]}
    >
      <Stack screenOptions={{ animation: "fade" }}>
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack>
    </SafeAreaView>
  );
}

export default AuthLayout;
