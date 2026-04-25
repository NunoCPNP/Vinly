import { COLORS } from "@/constants/colors";
import { StyleSheet, TextInput, View } from "react-native";
import { Typography } from "../Typography";
import { InputProps } from "./Input.types";

export function Input({
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  label,
  error = false,
  autoCapitalize,
}: InputProps) {
  return (
    <View style={styles.container}>
      {label && (
        <Typography
          value={label}
          center={true}
          variant="h4"
          bold={true}
          error={error}
        />
      )}
      <TextInput
        placeholder={placeholder}
        onChangeText={onChangeText}
        value={value ?? ""}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  input: {
    borderWidth: 0,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: COLORS.white,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 2,
    shadowOpacity: 0.1,
  },
});
