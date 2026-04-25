import { Button, Input } from "@/components";
import { router } from "expo-router";
import { t } from "i18next";
import { Controller } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { useAuthForm } from "../../hooks";

export type AuthFormProps = {
  setStep: (step: "auth" | "user") => void;
};

export function AuthForm({ setStep }: AuthFormProps) {
  const { control, handleSubmit, registerWithEmail, isSubmitting, errors } =
    useAuthForm({ setStep });

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <Input
            label={t("register.email")}
            placeholder={t("register.email_placeholder")}
            value={value}
            onChangeText={(text) => onChange(text.toLowerCase())}
            secureTextEntry={false}
            autoCapitalize="none"
            error={!!errors.email?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <Input
            label={t("register.password")}
            placeholder={t("register.password_placeholder")}
            value={value}
            onChangeText={onChange}
            secureTextEntry={true}
            error={!!errors.password?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, value } }) => (
          <Input
            label={t("register.confirm_password")}
            placeholder={t("register.confirm_password_placeholder")}
            value={value}
            onChangeText={onChange}
            secureTextEntry={true}
            error={!!errors.confirmPassword?.message}
          />
        )}
      />
      <View style={styles.buttonsContainer}>
        <Button
          title={t("register.create_your_account")}
          disabled={isSubmitting}
          onPress={handleSubmit(registerWithEmail)}
          type="primary"
        />
        <Button
          title={t("register.cancel")}
          disabled={isSubmitting}
          onPress={() => router.replace("/")}
          type="secondary"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingHorizontal: 20,
    gap: 16,
  },
  buttonsContainer: {
    marginTop: 36,
    gap: 10,
  },
});
