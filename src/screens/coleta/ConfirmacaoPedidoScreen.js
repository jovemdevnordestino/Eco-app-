import { useState } from "react";
import { Text, StyleSheet, View, Alert } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import NeoCard from "../../components/ui/NeoCard";
import GradientActionButton from "../../components/ui/GradientActionButton";
import ScreenScaffold from "../../components/ScreenScaffold";
import { createSolicitacao } from "../../supabase/data";
import { colors } from "../../theme";

export default function ConfirmacaoPedidoScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { data, hora, tipoId, materiais = [], quantidadeTexto = "" } = route.params ?? {};
  const [enviando, setEnviando] = useState(false);

  async function confirmar() {
    setEnviando(true);
    try {
      await createSolicitacao({
        tipoMaterialId: tipoId ?? null,
        dataDesejada: data ?? null,
        horarioDesejado: hora ?? null,
        materiaisLabels: materiais,
        descricaoQuantidade: quantidadeTexto || null,
      });
      Alert.alert("Pedido registrado", "Sua doação foi enviada. Coletores parceiros podem visualizá-la na área de doações.", [
        { text: "OK", onPress: () => navigation.popToTop() },
      ]);
    } catch (e) {
      Alert.alert("Não foi possível confirmar", e?.message ?? "Tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <ScreenScaffold
      showBack
      title="Confirmação do pedido"
      subtitle="Revise os dados e confirme para publicar a doação aos coletores parceiros."
      contentPaddingBottom={130}
    >
      <NeoCard delay={0}>
        <Row label="Data" value={data || "—"} />
        <Row label="Horário" value={hora || "—"} />
        <Row label="Materiais" value={materiais.length ? materiais.join(", ") : "—"} />
        <Row label="Quantidade / observações" value={quantidadeTexto || "—"} />
      </NeoCard>

      <View style={styles.actions}>
        <GradientActionButton
          label={enviando ? "Enviando…" : "Confirmar e enviar doação"}
          icon="cloud-upload-outline"
          onPress={confirmar}
        />
        <View style={{ height: 12 }} />
        <GradientActionButton
          variant="secondary"
          label="Voltar ao início das coletas"
          icon="home-outline"
          onPress={() => navigation.popToTop()}
        />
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
