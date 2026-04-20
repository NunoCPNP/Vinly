import { Button, Input, Logo, Typography } from "@/components";
import { supabase } from "@/lib/supabase";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";
import { toast } from "sonner-native";
import { LoginProps } from "./Login.types";

import { GoBackButton } from "./components";

export function Login({ withGoBackButton = false }: LoginProps) {
  const router = useRouter();
  const { t } = useTranslation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // --- SIGN IN ---
  async function signInWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error)
      toast.error(t("login.login_failed"), { description: error.message });

    setLoading(false);
  }

  return (
    <View style={styles.container}>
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
          <Pressable onPress={() => router.push("/register")}>
            <Typography value={t("login.sign_up")} variant="h4" bold={true} />
          </Pressable>
        </View>
      </View>
      <Input
        label={t("login.email")}
        placeholder={t("login.email_placeholder")}
        value={email}
        onChangeText={setEmail}
        secureTextEntry={false}
      />
      <Input
        label={t("login.password")}
        placeholder={t("login.password_placeholder")}
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />
      <View style={styles.buttonsContainer}>
        <Button
          title={t("login.sign_in")}
          disabled={loading}
          onPress={signInWithEmail}
          type="primary"
        />
        <Button
          title={t("login.create_account")}
          disabled={loading}
          onPress={() => router.push("/register")}
          type="secondary"
        />
      </View>
      {withGoBackButton && <GoBackButton label={t("login.go_back")} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 16,
    marginTop: 60,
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
});
