import { Logo, Typography } from "@/components";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";
import type { HeaderProps } from "./Header.types";

export function Header({ step }: HeaderProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Logo />
      <View>
        <Typography
          value={t("register.title")}
          variant="h1"
          bold={true}
          center={true}
        />
        {step === "auth" && (
          <View style={styles.subtitleContainer}>
            <Typography value={t("register.auth_subtitle")} variant="h4" />
            <Pressable onPress={() => router.replace("/login")}>
              <Typography
                value={t("register.login")}
                variant="h4"
                bold={true}
              />
            </Pressable>
          </View>
        )}
        {step === "user" && (
          <View style={styles.subtitleContainer}>
            <Typography value={t("register.user_subtitle")} variant="h4" />
          </View>
        )}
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
