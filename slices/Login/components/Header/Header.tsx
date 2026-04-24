import { Logo, Typography } from "@/components";
import { router } from "expo-router";
import { t } from "i18next";
import { Pressable, StyleSheet, View } from "react-native";

export function Header() {
  return (
    <View>
      <Logo />
      <View>
        <Typography
          value={t("login.title")}
          variant="h1"
          bold={true}
          center={true}
        />
        <View style={styles.subtitleContainer}>
          <Typography value={t("login.subtitle")} variant="h4" />
          <Pressable onPress={() => router.replace("/register")}>
            <Typography value={t("login.sign_up")} variant="h4" bold={true} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 16,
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
  buttonsContainer: {
    marginTop: 16,
    gap: 10,
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: "#b00020",
  },
});
