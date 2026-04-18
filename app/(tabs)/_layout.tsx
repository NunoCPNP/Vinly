import { COLORS } from "@/constants/colors";
import { Navigation } from "@/modules/Navigation";
import { Tabs } from "expo-router";
import { useTranslation } from "react-i18next";
import { SafeAreaView } from "react-native-safe-area-context";

function TabsLayout() {
  const { t } = useTranslation();

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      edges={["top"]}
    >
      <Tabs
        tabBar={(props) => <Navigation {...props} />}
        screenOptions={{ headerShown: false }}
      >
        <Tabs.Screen name="index" options={{ title: t("Home") }} />
        <Tabs.Screen name="explore" options={{ title: t("Explore") }} />
        <Tabs.Screen name="collection" options={{ title: t("Collection") }} />
        <Tabs.Screen name="profile" options={{ title: t("Profile") }} />
      </Tabs>
    </SafeAreaView>
  );
}

export default TabsLayout;
