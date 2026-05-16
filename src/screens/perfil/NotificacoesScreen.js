import { useCallback, useEffect, useState } from "react";
import { Text, StyleSheet, View, Switch, RefreshControl } from "react-native";
import NeoCard from "../../components/ui/NeoCard";
import ScreenScaffold from "../../components/ScreenScaffold";
import { fetchMinhasNotificacoes } from "../../supabase/data";
import { colors } from "../../theme";

const ITENS_FALLBACK = [
  { id: "lembrete", titulo: "Lembrete da coleta", desc: "Um dia antes e no dia do agendamento." },
  { id: "status", titulo: "Status do coletor", desc: "Ex.: coletor a caminho, concluído." },
  { id: "campanhas", titulo: "Campanhas ambientais", desc: "Novidades e campanhas da cidade." },
];

export default function NotificacoesScreen() {
  const [on, setOn] = useState({ lembrete: true, status: true, campanhas: false });
  const [doBanco, setDoBanco] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const carregar = useCallback(async () => {
    try {
      const rows = await fetchMinhasNotificacoes();
      setDoBanco(rows);
    } catch {
      setDoBanco([]);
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
      title="Notificações"
      subtitle="Registros da tabela notificações e preferências locais."
      contentPaddingBottom={130}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); carregar(); }} />
      }
    >
      {loading ? (
        <Text style={styles.muted}>Carregando…</Text>
      ) : doBanco.length > 0 ? (
        doBanco.map((n, i) => (
          <NeoCard key={n.id} delay={i * 50} style={styles.card}>
            <Text style={styles.titulo}>{n.titulo}</Text>
            <Text style={styles.desc}>{n.corpo || ""}</Text>
            <Text style={styles.meta}>{n.lida ? "Lida" : "Nova"}</Text>
          </NeoCard>
        ))
      ) : (
        ITENS_FALLBACK.map((item, i) => (
          <NeoCard key={item.id} delay={i * 60} style={styles.card}>
            <View style={styles.row}>
              <View style={styles.txt}>
                <Text style={styles.titulo}>{item.titulo}</Text>
                <Text style={styles.desc}>{item.desc}</Text>
              </View>
              <Switch
                value={on[item.id]}
                onValueChange={(v) => setOn((s) => ({ ...s, [item.id]: v }))}
                trackColor={{ false: "#ccc", true: colors.accentSoft }}
                thumbColor={on[item.id] ? colors.primary : "#f4f3f4"}
              />
            </View>
          </NeoCard>
        ))
      )}
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  txt: { flex: 1 },
  titulo: { fontSize: 15, fontWeight: "700", color: colors.text },
  desc: { fontSize: 13, color: colors.textMuted, marginTop: 4, lineHeight: 18 },
  meta: { fontSize: 12, color: colors.textMuted, marginTop: 8 },
  muted: { fontSize: 14, color: colors.textMuted },
});
