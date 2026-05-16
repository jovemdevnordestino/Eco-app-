import { Text, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import NeoCard from "../../components/ui/NeoCard";
import GradientActionButton from "../../components/ui/GradientActionButton";
import ScreenScaffold from "../../components/ScreenScaffold";
import { colors } from "../../theme";

export default function ColetasHubScreen() {
  const navigation = useNavigation();

  return (
    <ScreenScaffold
      title="Coletas"
      subtitle="Agende retirada em casa e informe o que será descartado."
      contentPaddingBottom={130}
    >
      <GradientActionButton label="Agendar coleta" icon="calendar-outline" onPress={() => navigation.navigate("AgendamentoColeta")} />
      <View style={styles.gap} />
      <GradientActionButton
        variant="secondary"
        label="Cadastrar materiais"
        icon="cube-outline"
        onPress={() => navigation.navigate("CadastroLixo")}
      />

      <NeoCard delay={100} style={styles.cardGap}>
        <Text style={styles.cardTitle}>Como funciona</Text>
        <Text style={styles.step}>1. Escolha data, horário e tipo de material</Text>
        <Text style={styles.step}>2. Descreva o que será descartado e a quantidade</Text>
        <Text style={styles.step}>3. Confirme o pedido e acompanhe o status</Text>
      </NeoCard>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  gap: { height: 12 },
  cardGap: { marginTop: 22 },
  cardTitle: { fontSize: 16, fontWeight: "800", color: colors.text, marginBottom: 10 },
  step: { fontSize: 14, color: colors.textMuted, marginTop: 6, lineHeight: 20 },
});
