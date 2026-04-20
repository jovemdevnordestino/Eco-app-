import { Text, StyleSheet, Linking, Pressable } from "react-native";
import NeoCard from "../../components/ui/NeoCard";
import GradientActionButton from "../../components/ui/GradientActionButton";
import ScreenScaffold from "../../components/ScreenScaffold";
import { colors } from "../../theme";

export default function SuporteScreen() {
  return (
    <ScreenScaffold
      showBack
      title="Suporte"
      subtitle="Fale com a equipe e tire dúvidas sobre coletas e pontos."
      contentPaddingBottom={130}
    >
      <NeoCard delay={0}>
        <Text style={styles.body}>
          Em breve: chat ou formulário integrado. Por enquanto, use o contato abaixo (exemplo).
        </Text>
      </NeoCard>
      <GradientActionButton label="Enviar e-mail" icon="mail-outline" onPress={() => Linking.openURL("mailto:suporte@ecocolet.exemplo")} />
      <Pressable style={styles.link} onPress={() => Linking.openURL("https://wa.me/5500000000000")}>
        <Text style={styles.linkTxt}>WhatsApp (quando disponível)</Text>
      </Pressable>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  body: { fontSize: 14, lineHeight: 22, color: colors.textMuted },
  link: { marginTop: 16, alignItems: "center" },
  linkTxt: { fontSize: 15, fontWeight: "700", color: colors.primary },
});
