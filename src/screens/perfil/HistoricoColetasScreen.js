import { useCallback, useEffect, useState } from "react";
import { Text, StyleSheet, View, RefreshControl } from "react-native";
import NeoCard from "../../components/ui/NeoCard";
import ScreenScaffold from "../../components/ScreenScaffold";
import { listMinhasSolicitacoes } from "../../supabase/data";
import { SOLICITACAO_STATUS_LABEL } from "../../constants/solicitacoes";
import { colors } from "../../theme";

function materiaisTexto(m) {
  if (!m) return "—";
  if (Array.isArray(m)) return m.length ? m.join(", ") : "—";
  try {
    const arr = JSON.parse(JSON.stringify(m));
    return Array.isArray(arr) && arr.length ? arr.join(", ") : "—";
  } catch {
    return "—";
  }
}

export default function HistoricoColetasScreen() {
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [erro, setErro] = useState("");

  const carregar = useCallback(async () => {
    setErro("");
    try {
      const rows = await listMinhasSolicitacoes();
      setLista(rows);
    } catch (e) {
      setErro(e?.message ?? "Erro ao carregar histórico.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  return (
    <ScreenScaffold
      showBack
      title="Histórico de coletas"
      subtitle="Seus pedidos e status."
      contentPaddingBottom={130}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); carregar(); }} />
      }
    >
      {loading ? (
        <Text style={styles.muted}>Carregando…</Text>
      ) : erro ? (
        <NeoCard delay={0}>
          <Text style={styles.erro}>{erro}</Text>
        </NeoCard>
      ) : lista.length === 0 ? (
        <NeoCard delay={0}>
          <Text style={styles.empty}>Nenhuma coleta registrada ainda.</Text>
          <Text style={styles.hint}>Quando você agendar e confirmar, o histórico aparecerá aqui.</Text>
        </NeoCard>
      ) : (
        lista.map((item, i) => (
          <NeoCard key={item.id} delay={i * 40} style={styles.card}>
            <Text style={styles.badge}>{SOLICITACAO_STATUS_LABEL[item.status] ?? item.status}</Text>
            <Text style={styles.meta}>
              {[item.data_desejada, item.horario_desejado].filter(Boolean).join(" · ") || "Sem data"}
            </Text>
            <Text style={styles.linha}>{materiaisTexto(item.materiais)}</Text>
            {item.descricao_quantidade ? (
              <Text style={styles.obs}>{item.descricao_quantidade}</Text>
            ) : null}
          </NeoCard>
        ))
      )}
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12 },
  badge: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.primary,
    marginBottom: 6,
  },
  meta: { fontSize: 14, color: colors.textMuted, marginBottom: 8 },
  linha: { fontSize: 15, color: colors.text, lineHeight: 22 },
  obs: { fontSize: 13, color: colors.textMuted, marginTop: 8 },
  empty: { fontSize: 16, fontWeight: "700", color: colors.text },
  hint: { marginTop: 8, fontSize: 14, color: colors.textMuted, lineHeight: 20 },
  erro: { color: "#B91C1C", fontSize: 14 },
  muted: { color: colors.textMuted },
});
