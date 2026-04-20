import { Text, StyleSheet } from "react-native";
import NeoCard from "../../components/ui/NeoCard";
import ScreenScaffold from "../../components/ScreenScaffold";
import { colors } from "../../theme";

const BLOCOS = [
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
  return (
    <ScreenScaffold showBack title="Educação ambiental" subtitle="Explicações simples para o dia a dia." contentPaddingBottom={130}>
      {BLOCOS.map((b, i) => (
        <NeoCard key={b.titulo} delay={i * 70} style={styles.card}>
          <Text style={styles.titulo}>{b.titulo}</Text>
          <Text style={styles.texto}>{b.texto}</Text>
        </NeoCard>
      ))}
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12 },
  titulo: { fontSize: 16, fontWeight: "800", color: colors.text, marginBottom: 8 },
  texto: { fontSize: 14, lineHeight: 22, color: colors.textMuted },
});
