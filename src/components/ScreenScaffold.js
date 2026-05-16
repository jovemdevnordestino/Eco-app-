import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import CodeSignature from "./CodeSignature";
import ScreenBackdrop from "./ui/ScreenBackdrop";
import { colors } from "../theme";

export default function ScreenScaffold({
  title,
  subtitle,
  children,
  contentPaddingBottom = 120,
  showSignature = true,
  showBack = false,
  refreshControl,
}) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <View style={styles.root}>
      <ScreenBackdrop />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 12, paddingBottom: contentPaddingBottom },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
      >
        {showBack ? (
          <Pressable onPress={() => navigation.goBack()} style={styles.backRow} hitSlop={12}>
            <Ionicons name="chevron-back" size={24} color={colors.primary} />
            <Text style={styles.backTxt}>Voltar</Text>
          </Pressable>
        ) : null}
        {title ? <Text style={styles.title}>{title}</Text> : null}
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {children}
        {showSignature ? <CodeSignature /> : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  scroll: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 20 },
  backRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    alignSelf: "flex-start",
  },
  backTxt: { fontSize: 16, fontWeight: "600", color: colors.primary, marginLeft: 2 },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    lineHeight: 22,
    marginBottom: 18,
  },
});
