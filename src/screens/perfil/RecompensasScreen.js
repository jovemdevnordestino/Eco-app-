import { Text, StyleSheet, View } from "react-native";
import NeoCard from "../../components/ui/NeoCard";
import ScreenScaffold from "../../components/ScreenScaffold";
import { colors } from "../../theme";

export default function RecompensasScreen() {
  return (
    <ScreenScaffold
      showBack
      title="Pontos e recompensas"
      subtitle="Ganhe pontos ao reciclar e desbloqueie conquistas."
      contentPaddingBottom={130}
    >
      <View style={styles.pontosBox}>
        <Text style={styles.pontosLabel}>Seus pontos</Text>
        <Text style={styles.pontosVal}>0</Text>
        <Text style={styles.pontosSub}>Ranking e selos em breve</Text>
      </View>

      <NeoCard delay={80}>
        <Text style={styles.cardTitle}>Conquistas</Text>
        <Text style={styles.cardBody}>Primeira coleta • 10 kg reciclados • Mês sustentável — placeholders para gamificação.</Text>
      </NeoCard>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  pontosBox: { alignItems: "center", paddingVertical: 20, marginBottom: 8 },
  pontosLabel: { fontSize: 13, fontWeight: "700", color: colors.textMuted },
  pontosVal: { fontSize: 40, fontWeight: "900", color: colors.primary, marginTop: 4 },
  pontosSub: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
  cardTitle: { fontSize: 16, fontWeight: "800", color: colors.text, marginBottom: 8 },
  cardBody: { fontSize: 14, lineHeight: 21, color: colors.textMuted },
});
