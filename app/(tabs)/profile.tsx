import { TabScreenTransition } from "@/components/TabScreenTransition";
import { COLORS } from "@/constants/colors";
import { StyleSheet, Text, View } from "react-native";

function ProfileScreen() {
  return (
    <TabScreenTransition>
      <View style={styles.container}>
        <Text>Profile Screen</Text>
      </View>
    </TabScreenTransition>
  );
}

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
});
