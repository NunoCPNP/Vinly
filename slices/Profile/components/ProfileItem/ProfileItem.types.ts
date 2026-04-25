import { Feather } from "@expo/vector-icons";

export type ProfileItemProps = {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  action: () => void;
};
