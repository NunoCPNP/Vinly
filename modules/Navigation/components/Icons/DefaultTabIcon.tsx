import { Feather } from "@expo/vector-icons";

type IconProps = { focused?: boolean; color?: string };

export function DefaultTabIcon(props: IconProps) {
  return <Feather name="circle" size={24} {...props} />;
}
