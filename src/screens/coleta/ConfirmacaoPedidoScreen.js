import { Text, StyleSheet, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import NeoCard from "../../components/ui/NeoCard";
import GradientActionButton from "../../components/ui/GradientActionButton";
import ScreenScaffold from "../../components/ScreenScaffold";
import { colors } from "../../theme";

export default function ConfirmacaoPedidoScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { data, hora, materiais = [], quantidadeTexto = "" } = route.params ?? {};

  return (
    <ScreenScaffold
      showBack
      title="Confirmação do pedido"
      subtitle="Resumo do agendamento. Em breve: atualizações por notificação (ex.: coletor a caminho)."
      contentPaddingBottom={130}
    >
      <NeoCard delay={0}>
        <Row label="Data" value={data || "—"} />
        <Row label="Horário" value={hora || "—"} />
        <Row label="Materiais" value={materiais.length ? materiais.join(", ") : "—"} />
        <Row label="Quantidade / observações" value={quantidadeTexto || "—"} />
      </NeoCard>

      <View style={styles.actions}>
        <GradientActionButton label="Voltar ao início das coletas" icon="home-outline" onPress={() => navigation.popToTop()} />
      </View>
    </ScreenScaffold>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  rowLabel: { fontSize: 12, fontWeight: "700", color: colors.textMuted, marginBottom: 4 },
  rowValue: { fontSize: 15, color: colors.text, lineHeight: 22 },
  actions: { marginTop: 24 },
});
