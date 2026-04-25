import type { TextInputProps } from "react-native";

export type InputProps = {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry: boolean;
  label?: string;
  error?: boolean;
  autoCapitalize?: TextInputProps["autoCapitalize"];
};
