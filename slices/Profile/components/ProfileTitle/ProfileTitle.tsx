import { Typography } from "@/components";
import { StyleSheet, View } from "react-native";
import { ProfileTitleProps } from "./ProfileTitle.types";

export function ProfileTitle({ title }: ProfileTitleProps) {
  return (
    <View style={styles.container}>
      <Typography value={title} variant="h4" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
});
