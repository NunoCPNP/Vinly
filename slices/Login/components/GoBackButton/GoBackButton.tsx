import { Typography } from "@/components";
import { Link } from "expo-router";
import { StyleSheet } from "react-native";
import { GoBackButtonProps } from "./GoBackButton.types";

export function GoBackButton({ label }: GoBackButtonProps) {
  return (
    <Link href="/" replace style={styles.button}>
      <Typography value={label} variant="h4" bold={true} center={true} />
    </Link>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 20,
  },
});
