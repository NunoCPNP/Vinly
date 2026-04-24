import { Logo, Typography } from "@/components";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

export function Header() {
  return (
    <View style={styles.container}>
      <Logo />
      <View>
        <Typography
          value={"Welcome to Vinly"}
          variant="h1"
          bold={true}
          center={true}
        />
        <View style={styles.subtitleContainer}>
          <Typography value={"Already have an account?"} variant="h4" />
          <Pressable onPress={() => router.replace("/login")}>
            <Typography value={"Login"} variant="h4" bold={true} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
  },
  subtitleContainer: {
    marginTop: 10,
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
});
