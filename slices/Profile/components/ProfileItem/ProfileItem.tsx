import { Typography } from "@/components";
import { COLORS } from "@/constants/colors";
import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";
import { ProfileItemProps } from "./ProfileItem.types";

export function ProfileItem({ icon, title, action }: ProfileItemProps) {
  return (
    <Pressable onPress={action} style={styles.profileItem}>
      <View style={styles.profileItemContent}>
        <Feather name={icon} size={16} color={COLORS.secondary} />
        <Typography value={title} variant="h4" bold={true} />
      </View>
      <Feather name="chevron-right" size={18} color={COLORS.secondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  profileItem: {
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    justifyContent: "space-between",
  },
  profileItemContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
