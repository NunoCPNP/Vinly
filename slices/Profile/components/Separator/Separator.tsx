import { COLORS } from "@/constants/colors";
import { StyleSheet, View } from "react-native";

export function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  separator: {
    height: 6,
    backgroundColor: COLORS.white,
    marginVertical: 10,
  },
});
