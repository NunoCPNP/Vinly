import { TabScreenTransition } from "@/components/TabScreenTransition";
import { COLORS } from "@/constants/colors";
import {
  createMaterialTopTabNavigator,
  MaterialTopTabNavigationEventMap,
  MaterialTopTabNavigationOptions,
} from "@react-navigation/material-top-tabs";
import { ParamListBase, TabNavigationState } from "@react-navigation/native";
import { withLayoutContext } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const MaterialTopTabs = createMaterialTopTabNavigator();

const TopTabs = withLayoutContext<
  MaterialTopTabNavigationOptions,
  typeof MaterialTopTabs.Navigator,
  TabNavigationState<ParamListBase>,
  MaterialTopTabNavigationEventMap
>(MaterialTopTabs.Navigator);

function CollectionLayout() {
  return (
    <TabScreenTransition>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: COLORS.background }}
        edges={["top"]}
      >
        <TopTabs
          screenOptions={{
            tabBarActiveTintColor: COLORS.secondary,
            tabBarInactiveTintColor: COLORS.primary,
            tabBarIndicatorStyle: { backgroundColor: COLORS.secondary },
            tabBarStyle: { backgroundColor: COLORS.white },
            tabBarScrollEnabled: false,
          }}
        >
          <TopTabs.Screen
            name="index"
            options={{ title: "My collection", tabBarLabel: "My collection" }}
          />
          <TopTabs.Screen
            name="add"
            options={{ title: "Add new item", tabBarLabel: "Add new item" }}
          />
        </TopTabs>
      </SafeAreaView>
    </TabScreenTransition>
  );
}

export default CollectionLayout;
