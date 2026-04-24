import { useIsFocused } from "@react-navigation/native";
import { useEffect } from "react";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { TabScreenTransitionProps } from "./TabScreenTransition.types";

const ENTER = { duration: 280 };

export function TabScreenTransition({
  children,
  style,
}: TabScreenTransitionProps) {
  const isFocused = useIsFocused();
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (isFocused) {
      opacity.value = 0;

      opacity.value = withTiming(1, ENTER);
    } else {
      cancelAnimation(opacity);

      opacity.value = 0;
    }
  }, [isFocused, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[{ flex: 1 }, style, animatedStyle]}>
      {children}
    </Animated.View>
  );
}
