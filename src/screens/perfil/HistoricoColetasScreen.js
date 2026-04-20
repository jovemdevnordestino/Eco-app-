import { Text, StyleSheet } from "react-native";
import NeoCard from "../../components/ui/NeoCard";
import ScreenScaffold from "../../components/ScreenScaffold";
import { colors } from "../../theme";

export default function HistoricoColetasScreen() {
  return (
    <ScreenScaffold showBack title="Histórico de coletas" subtitle="Seus pedidos e status." contentPaddingBottom={130}>
      <NeoCard delay={0}>
        <Text style={styles.empty}>Nenhuma coleta registrada ainda.</Text>
        <Text style={styles.hint}>Quando você agendar, o histórico aparecerá aqui com datas e status.</Text>
      </NeoCard>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  empty: { fontSize: 16, fontWeight: "700", color: colors.text },
  hint: { marginTop: 8, fontSize: 14, color: colors.textMuted, lineHeight: 20 },
});
