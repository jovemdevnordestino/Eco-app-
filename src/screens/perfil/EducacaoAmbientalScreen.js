import { useCallback, useEffect, useState } from "react";
import { Text, StyleSheet, RefreshControl } from "react-native";
import NeoCard from "../../components/ui/NeoCard";
import ScreenScaffold from "../../components/ScreenScaffold";
import { fetchConteudosEducativos } from "../../supabase/data";
import { colors } from "../../theme";

const BLOCOS_FALLBACK = [
  {
    titulo: "Por que não jogar no lixo comum?",
    texto:
      "Lixo eletrônico misturado ao orgânico ou seco pode vazar metais pesados e produtos químicos no meio ambiente e na saúde dos trabalhadores dos aterros.",
  },
  {
    titulo: "O que acontece com o lixo eletrônico?",
    texto:
      "Em pontos de coleta adequados, materiais são separados: metais e plásticos podem ser reciclados; componentes perigosos recebem tratamento específico.",
  },
  {
    titulo: "Dicas sustentáveis",
    texto:
      "Guarde equipamentos quebrados em local seco; apague dados de celulares e computadores antes do descarte; prefira consertar antes de trocar.",
  },
];

export default function EducacaoAmbientalScreen() {
  const [blocos, setBlocos] = useState(BLOCOS_FALLBACK);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const carregar = useCallback(async () => {
    try {
      const rows = await fetchConteudosEducativos();
      if (rows?.length) {
        setBlocos(rows.map((r) => ({ titulo: r.titulo, texto: r.corpo || "" })));
      } else {
        setBlocos(BLOCOS_FALLBACK);
      }
    } catch {
      setBlocos(BLOCOS_FALLBACK);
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
      title="Educação ambiental"
      subtitle="Conteúdos do banco (se houver) e texto fixo como fallback."
      contentPaddingBottom={130}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); carregar(); }} />
      }
    >
      {loading ? (
        <Text style={styles.muted}>Carregando…</Text>
      ) : (
        blocos.map((b, i) => (
          <NeoCard key={`${b.titulo}-${i}`} delay={i * 70} style={styles.card}>
            <Text style={styles.titulo}>{b.titulo}</Text>
            <Text style={styles.texto}>{b.texto}</Text>
          </NeoCard>
        ))
      )}
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12 },
  titulo: { fontSize: 16, fontWeight: "800", color: colors.text, marginBottom: 8 },
  texto: { fontSize: 14, lineHeight: 22, color: colors.textMuted },
  muted: { fontSize: 14, color: colors.textMuted },
});
