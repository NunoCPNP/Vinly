import { Button, Input } from "@/components";
import { t } from "i18next";
import { Controller } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { useUserForm } from "../../hooks";

export function UserForm() {
  const { control, handleSubmit, createUser, isSubmitting, errors } =
    useUserForm();

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="username"
        render={({ field: { onChange, value } }) => (
          <Input
            label={t("register.username")}
            placeholder={t("register.username_placeholder")}
            value={value}
            onChangeText={onChange}
            secureTextEntry={false}
            error={!!errors.username?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="firstName"
        render={({ field: { onChange, value } }) => (
          <Input
            label={t("register.first_name")}
            placeholder={t("register.first_name_placeholder")}
            value={value}
            onChangeText={onChange}
            secureTextEntry={false}
            error={!!errors.firstName?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="lastName"
        render={({ field: { onChange, value } }) => (
          <Input
            label={t("register.last_name")}
            placeholder={t("register.last_name_placeholder")}
            value={value}
            onChangeText={onChange}
            secureTextEntry={false}
            error={!!errors.lastName?.message}
          />
        )}
      />
      <View style={styles.buttonsContainer}>
        <Button
          title={t("register.finish_registration")}
          disabled={isSubmitting}
          onPress={handleSubmit(createUser)}
          type="primary"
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
