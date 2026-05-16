import { useCallback, useEffect, useState } from "react";
import { Text, StyleSheet, View, ScrollView, Pressable, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import NeoCard from "../../components/ui/NeoCard";
import GradientActionButton from "../../components/ui/GradientActionButton";
import ScreenScaffold from "../../components/ScreenScaffold";
import { TIPOS_LIXO } from "../../constants/materiais";
import { fetchPontosColeta } from "../../supabase/data";
import { colors } from "../../theme";

export default function MapaPontosScreen() {
  const [filtro, setFiltro] = useState(null);
  const [pontos, setPontos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  const carregar = useCallback(async () => {
    setErro("");
    try {
      const rows = await fetchPontosColeta();
      setPontos(rows);
    } catch (e) {
      setErro(e?.message ?? "Não foi possível carregar os pontos.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const pontosFiltrados = filtro
    ? pontos.filter((p) => {
        const hay = `${p.nome} ${p.descricao} ${p.endereco}`.toLowerCase();
        const label = TIPOS_LIXO.find((t) => t.id === filtro)?.label?.toLowerCase() ?? "";
        return !label || hay.includes(label.split(" ")[0] ?? "");
      })
    : pontos;

  return (
    <ScreenScaffold
      title="Mapa de pontos"
      subtitle="Locais cadastrados que recebem lixo eletrônico. Dados vindos do Supabase."
      contentPaddingBottom={130}
    >
      <View style={styles.mapPlaceholder}>
        <Ionicons name="map-outline" size={48} color={colors.primary} />
        <Text style={styles.mapHint}>Mapa interativo (integração em breve)</Text>
      </View>

      <Text style={styles.filterLabel}>Filtrar por tipo (aproximação pelo texto)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
        <Pressable onPress={() => setFiltro(null)} style={[styles.chip, filtro === null && styles.chipOn]}>
          <Text style={[styles.chipTxt, filtro === null && styles.chipTxtOn]}>Todos</Text>
        </Pressable>
        {TIPOS_LIXO.map((t) => (
          <Pressable key={t.id} onPress={() => setFiltro(t.id)} style={[styles.chip, filtro === t.id && styles.chipOn]}>
            <Text style={styles.chipEmoji}>{t.emoji}</Text>
            <Text style={[styles.chipTxt, filtro === t.id && styles.chipTxtOn]}>{t.label}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {loading ? (
        <Text style={styles.muted}>Carregando pontos…</Text>
      ) : erro ? (
        <NeoCard delay={0}>
          <Text style={styles.erro}>{erro}</Text>
        </NeoCard>
      ) : pontosFiltrados.length === 0 ? (
        <NeoCard delay={0}>
          <Text style={styles.pontoTitle}>Nenhum ponto cadastrado</Text>
          <Text style={styles.pontoAddr}>Cadastre pontos na tabela pontos_coleta no Supabase para listá-los aqui.</Text>
        </NeoCard>
      ) : (
        pontosFiltrados.map((p, i) => (
          <NeoCard key={p.id} delay={i * 60} style={styles.cardGap}>
            <Text style={styles.pontoTitle}>{p.nome}</Text>
            {p.endereco ? <Text style={styles.pontoAddr}>{p.endereco}</Text> : null}
            {p.descricao ? <Text style={styles.pontoMeta}>{p.descricao}</Text> : null}
            <GradientActionButton
              label="Abrir no mapa"
              icon="navigate-outline"
              onPress={() => {
                const q = encodeURIComponent(p.endereco || p.nome || "");
                if (q) Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${q}`);
              }}
            />
          </NeoCard>
        ))
      )}
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  mapPlaceholder: {
    height: 200,
    borderRadius: 20,
    backgroundColor: "rgba(13, 79, 60, 0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  mapHint: { marginTop: 10, color: colors.textMuted, fontSize: 13 },
  filterLabel: { fontSize: 14, fontWeight: "700", color: colors.text, marginBottom: 10 },
  chipsRow: { gap: 8, paddingBottom: 8, flexDirection: "row" },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  chipOn: { borderColor: colors.primary, backgroundColor: colors.accentSoft },
  chipEmoji: { fontSize: 14, marginRight: 4 },
  chipTxt: { fontSize: 12, fontWeight: "600", color: colors.text },
  chipTxtOn: { color: colors.primary },
  cardGap: { marginTop: 12 },
  pontoTitle: { fontSize: 16, fontWeight: "800", color: colors.text },
  pontoAddr: { marginTop: 4, color: colors.textMuted, fontSize: 14 },
  pontoMeta: { marginTop: 8, marginBottom: 14, fontSize: 13, color: colors.text },
  erro: { color: "#B91C1C", fontSize: 14 },
  muted: { fontSize: 14, color: colors.textMuted, marginBottom: 8 },
});
