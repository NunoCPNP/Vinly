import { Navigation } from "@/modules/Navigation";
import { Tabs } from "expo-router";

function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <Navigation {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="explore" options={{ title: "Explore" }} />
      <Tabs.Screen name="collection" options={{ title: "Collection" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}

export default TabsLayout;
