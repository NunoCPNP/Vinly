import { COLORS } from "@/constants/colors";
import { Text, TextStyle } from "react-native";
import { TypographyProps, Variant } from "./Typography.types";

const VARIANT_STYLE: Record<Variant, Pick<TextStyle, "fontSize" | "color">> = {
  h1: { fontSize: 32, color: COLORS.secondary },
  h2: { fontSize: 28, color: COLORS.secondary },
  h3: { fontSize: 24, color: COLORS.secondary },
  h4: { fontSize: 14, color: COLORS.secondary },
  body: { fontSize: 14, color: COLORS.black },
};

export function Typography({
  value,
  variant,
  center = false,
  bold = false,
  error = false,
}: TypographyProps) {
  const style: TextStyle = {
    ...VARIANT_STYLE[variant],
    textAlign: center ? "center" : "left",
    fontWeight: bold ? "700" : "400",
  };

  return <Text style={[style, error && { color: COLORS.error }]}>{value}</Text>;
}
