import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { gradients, shadows } from "../../theme";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function GradientActionButton({ label, icon, onPress, variant = "primary" }) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const gradientColors = variant === "secondary" ? ["#FFFFFF", "#F1F5F9"] : gradients.button;

  return (
    <AnimatedPressable
      onPress={() => {
        if (Platform.OS !== "web") {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        onPress?.();
      }}
      onPressIn={() => {
        scale.value = withSpring(0.96, { damping: 15, stiffness: 400 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 12, stiffness: 200 });
      }}
      style={[styles.touch, animatedStyle, variant === "secondary" && styles.touchSecondary]}
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradient, variant === "secondary" && styles.gradientSecondary]}
      >
        {icon ? (
          <View style={styles.iconWrap}>
            <Ionicons name={icon} size={20} color={variant === "secondary" ? "#0D4F3C" : "#fff"} />
          </View>
        ) : null}
        <Text style={[styles.label, variant === "secondary" && styles.labelSecondary]}>{label}</Text>
        <Ionicons
          name="chevron-forward"
          size={18}
          color={variant === "secondary" ? "#0D4F3C" : "rgba(255,255,255,0.9)"}
        />
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  touch: {
    width: "100%",
    borderRadius: 16,
    overflow: "hidden",
    ...shadows.button,
  },
  touchSecondary: {
    shadowOpacity: 0.06,
    elevation: 2,
  },
  gradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 10,
  },
  gradientSecondary: {
    borderWidth: 1,
    borderColor: "rgba(15, 23, 42, 0.08)",
  },
  iconWrap: {
    marginRight: 4,
  },
  label: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: -0.2,
  },
  labelSecondary: {
    color: "#0F172A",
    flex: 1,
  },
});
