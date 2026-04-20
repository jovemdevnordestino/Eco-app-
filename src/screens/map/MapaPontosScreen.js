import { useState } from "react";
import { Text, StyleSheet, View, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import NeoCard from "../../components/ui/NeoCard";
import GradientActionButton from "../../components/ui/GradientActionButton";
import ScreenScaffold from "../../components/ScreenScaffold";
import { TIPOS_LIXO } from "../../constants/materiais";
import { colors } from "../../theme";

export default function MapaPontosScreen() {
  const [filtro, setFiltro] = useState(null);

  return (
    <ScreenScaffold
      title="Mapa de pontos"
      subtitle="Locais próximos que recebem lixo eletrônico. Filtre por tipo e trace rota até o ponto."
      contentPaddingBottom={130}
    >
      <View style={styles.mapPlaceholder}>
        <Ionicons name="map-outline" size={48} color={colors.primary} />
        <Text style={styles.mapHint}>Mapa interativo (integração em breve)</Text>
      </View>

      <Text style={styles.filterLabel}>Filtrar por tipo</Text>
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

      <NeoCard delay={0} style={styles.cardGap}>
        <Text style={styles.pontoTitle}>Ponto exemplo — 1,2 km</Text>
        <Text style={styles.pontoAddr}>Rua das Flores, 100 — Centro</Text>
        <Text style={styles.pontoMeta}>Aceita: pilhas, celulares, cabos</Text>
        <GradientActionButton label="Traçar rota até o ponto" icon="navigate-outline" onPress={() => {}} />
      </NeoCard>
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
});
