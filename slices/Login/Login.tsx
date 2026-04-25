import { Button, Input } from "@/components";
import { useRouter } from "expo-router";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { LoginProps } from "./Login.types";
import { CancelButton, Header } from "./components";
import { useLogin } from "./hooks/useLogin/useLogin";

export function Login({ withGoCancelButton = false }: LoginProps) {
  const router = useRouter();
  const { t } = useTranslation();
  const { control, handleSubmit, signInWithEmail, isSubmitting, errors } =
    useLogin();

  return (
    <View style={styles.container}>
      <Header />
      <View>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <Input
              label={t("login.email")}
              placeholder={t("login.email_placeholder")}
              value={value}
              onChangeText={(text) => onChange(text.toLowerCase())}
              secureTextEntry={false}
              autoCapitalize="none"
              error={!!errors.email?.message}
            />
          )}
        />
      </View>
      <View>
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <Input
              label={t("login.password")}
              placeholder={t("login.password_placeholder")}
              value={value}
              onChangeText={onChange}
              secureTextEntry={true}
              error={!!errors.password?.message}
            />
          )}
        />
      </View>
      <View style={styles.buttonsContainer}>
        <Button
          title={t("login.login")}
          disabled={isSubmitting}
          dimWhenDisabled={false}
          onPress={handleSubmit(signInWithEmail)}
          type="primary"
        />
        <Button
          title={t("login.create_account")}
          disabled={isSubmitting}
          dimWhenDisabled={false}
          onPress={() => router.replace("/register")}
          type="secondary"
        />
      </View>
      {withGoCancelButton && <CancelButton label={t("login.cancel")} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 16,
    marginTop: 40,
  },
  buttonsContainer: {
    marginTop: 16,
    gap: 10,
  },
});
