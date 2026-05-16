import { Text, StyleSheet, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { colors } from "../theme";

export default function CodeSignature() {
  return (
    <Animated.View
      entering={FadeIn.delay(400).duration(500)}
      style={styles.wrap}
      accessible
      accessibilityLabel="Programado por Jeferson de Souza Nogueira"
    >
      <Text style={styles.line}>Programado por</Text>
      <Text style={styles.name}>Jeferson de Souza Nogueira / Aluno do 3° ano da EREMA  </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: "auto",
    paddingTop: 16,
    paddingBottom: 6,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    alignItems: "center",
    width: "100%",
  },
  line: {
    fontSize: 10,
    color: colors.textMuted,
    letterSpacing: 0.15,
  },
  name: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: "600",
    color: colors.primary,
    letterSpacing: 0.1,
  },
});
