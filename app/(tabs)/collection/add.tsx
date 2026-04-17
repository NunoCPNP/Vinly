import { COLORS } from "@/constants/colors";
import { StyleSheet, Text, View } from "react-native";

function AddNewItemScreen() {
  return (
    <View style={styles.container}>
      <Text>Add new item</Text>
    </View>
  );
}

export default AddNewItemScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
});
