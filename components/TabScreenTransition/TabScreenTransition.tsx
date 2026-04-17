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
  const translateY = useSharedValue(12);

  useEffect(() => {
    if (isFocused) {
      opacity.value = 0;
      translateY.value = 12;
      opacity.value = withTiming(1, ENTER);
      translateY.value = withTiming(0, ENTER);
    } else {
      cancelAnimation(opacity);
      cancelAnimation(translateY);
      opacity.value = 0;
      translateY.value = 12;
    }
  }, [isFocused, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[{ flex: 1 }, style, animatedStyle]}>
      {children}
    </Animated.View>
  );
}
