import { Feather } from "@expo/vector-icons";
import { type ReactElement } from "react";

type IconProps = { focused?: boolean; color?: string };

export const RouteIcons: Record<string, (props: IconProps) => ReactElement> = {
  index: (props) => <Feather name="home" size={24} {...props} />,
  explore: (props) => <Feather name="search" size={24} {...props} />,
  collection: (props) => <Feather name="disc" size={24} {...props} />,
  profile: (props) => <Feather name="user" size={24} {...props} />,
};
