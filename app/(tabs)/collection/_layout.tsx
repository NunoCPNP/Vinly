import { TabScreenTransition } from "@/components/TabScreenTransition";
import { COLORS } from "@/constants/colors";
import {
  createMaterialTopTabNavigator,
  MaterialTopTabNavigationEventMap,
  MaterialTopTabNavigationOptions,
} from "@react-navigation/material-top-tabs";
import { ParamListBase, TabNavigationState } from "@react-navigation/native";
import { withLayoutContext } from "expo-router";
import { useTranslation } from "react-i18next";

const MaterialTopTabs = createMaterialTopTabNavigator();

const TopTabs = withLayoutContext<
  MaterialTopTabNavigationOptions,
  typeof MaterialTopTabs.Navigator,
  TabNavigationState<ParamListBase>,
  MaterialTopTabNavigationEventMap
>(MaterialTopTabs.Navigator);

function CollectionLayout() {
  const { t } = useTranslation();

  return (
    <TabScreenTransition>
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
          options={{
            title: t("My collection"),
            tabBarLabel: t("My collection"),
          }}
        />
        <TopTabs.Screen
          name="add"
          options={{ title: t("Add new item"), tabBarLabel: t("Add new item") }}
        />
      </TopTabs>
    </TabScreenTransition>
  );
}

export default CollectionLayout;
