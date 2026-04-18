import { TabScreenTransition } from "@/components/TabScreenTransition";
import { COLORS } from "@/constants/colors";
import { StyleSheet, Text, View } from "react-native";

function LoginScreen() {
  return (
    <TabScreenTransition>
      <View style={styles.container}>
        <Text>Login Screen</Text>
      </View>
    </TabScreenTransition>
  );
}

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
});
