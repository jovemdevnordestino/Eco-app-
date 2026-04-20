import { StyleSheet } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { colors, shadows } from "../../theme";

export default function NeoCard({ children, delay = 0, style }) {
  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(420)} style={[styles.card, shadows.card, style]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
