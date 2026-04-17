import { TabScreenTransition } from "@/components/TabScreenTransition";
import { COLORS } from "@/constants/colors";
import { StyleSheet, Text, View } from "react-native";

function ExploreScreen() {
  return (
    <TabScreenTransition>
      <View style={styles.container}>
        <Text>Explore Screen</Text>
      </View>
    </TabScreenTransition>
  );
}

export default ExploreScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
});
