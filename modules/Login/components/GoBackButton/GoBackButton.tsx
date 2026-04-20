import { Typography } from "@/components";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet } from "react-native";
import { GoBackButtonProps } from "./GoBackButton.types";

export function GoBackButton({ label }: GoBackButtonProps) {
  const router = useRouter();
  return (
    <Pressable onPress={() => router.replace("/")} style={styles.button}>
      <Typography value={label} variant="h4" bold={true} center={true} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 20,
  },
});
