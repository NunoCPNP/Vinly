import { COLORS } from "@/constants/colors";
import { Navigation } from "@/modules/Navigation";
import { Tabs } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

function TabsLayout() {
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      edges={["top"]}
    >
      <Tabs
        tabBar={(props) => <Navigation {...props} />}
        screenOptions={{ headerShown: false }}
      >
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="explore" options={{ title: "Explore" }} />
        <Tabs.Screen name="collection" options={{ title: "Collection" }} />
        <Tabs.Screen name="profile" options={{ title: "Profile" }} />
      </Tabs>
    </SafeAreaView>
  );
}

export default TabsLayout;
