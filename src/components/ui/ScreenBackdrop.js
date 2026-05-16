import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { gradients, colors } from "../../theme";

export default function ScreenBackdrop() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient colors={gradients.screen} style={StyleSheet.absoluteFill} />
      <View style={[styles.blob, styles.blob1]} />
      <View style={[styles.blob, styles.blob2]} />
      <View style={[styles.blob, styles.blob3]} />
    </View>
  );
}

const styles = StyleSheet.create({
  blob: {
    position: "absolute",
    borderRadius: 999,
  },
  blob1: {
    width: 280,
    height: 280,
    top: -80,
    right: -100,
    backgroundColor: colors.mesh1,
    opacity: 0.6,
  },
  blob2: {
    width: 200,
    height: 200,
    bottom: "25%",
    left: -60,
    backgroundColor: colors.mesh2,
    opacity: 0.9,
  },
  blob3: {
    width: 120,
    height: 120,
    bottom: 120,
    right: 40,
    backgroundColor: colors.mesh3,
    opacity: 0.7,
  },
});
