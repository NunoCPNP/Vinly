import { COLORS } from "@/constants/colors";
import { Pressable, Text } from "react-native";
import { ButtonProps, ButtonStyle } from "./Button.types";

const TYPE_STYLE: Record<ButtonProps["type"], ButtonStyle> = {
  primary: {
    backgroundColor: COLORS.secondary,
    color: COLORS.white,
    padding: 14,
    borderRadius: 10,
  },
  secondary: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    color: COLORS.secondary,
    padding: 14,
    borderRadius: 10,
  },
};

export function CustomButton({
  type,
  title,
  disabled = false,
  dimWhenDisabled = true,
  onPress,
}: ButtonProps) {
  const style: ButtonStyle = {
    ...TYPE_STYLE[type],
    ...(disabled && dimWhenDisabled && { opacity: 0.5 }),
  };

  return (
    <Pressable disabled={disabled} onPress={onPress} style={style}>
      <Text
        style={{ color: style.color, textAlign: "center", fontWeight: "bold" }}
      >
        {title}
      </Text>
    </Pressable>
  );
}
