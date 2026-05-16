import { Text, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import NeoCard from "../../components/ui/NeoCard";
import GradientActionButton from "../../components/ui/GradientActionButton";
import ScreenScaffold from "../../components/ScreenScaffold";
import { colors } from "../../theme";

const KG_MOCK = "5";

export default function ImpactoAmbientalScreen() {
  const navigation = useNavigation();

  return (
    <ScreenScaffold
      title="Seu impacto"
      subtitle="Acompanhe quanto lixo eletrônico você já encaminhou para descarte correto."
      contentPaddingBottom={130}
    >
      <View style={styles.heroStat}>
        <Text style={styles.heroNum}>{KG_MOCK} kg</Text>
        <Text style={styles.heroCaption}>de eletrônicos já reciclados por você</Text>
      </View>

      <NeoCard delay={80}>
        <Text style={styles.factTitle}>Por que isso importa?</Text>
        <Text style={styles.fact}>
          Resíduos eletrônicos no lixo comum vazam chumbo, mercúrio e outras substâncias que contaminam solo e lençóis freáticos.
        </Text>
        <Text style={[styles.fact, styles.factGap]}>
          O descarte correto permite reciclar metais e plásticos, reduzindo extração de minérios e emissões de CO₂.
        </Text>
      </NeoCard>

      <NeoCard delay={140} style={styles.cardGap}>
        <Text style={styles.factTitle}>Dica rápida</Text>
        <Text style={styles.fact}>
          Uma única pilha pode poluir milhares de litros de água se descartada errado — guarde em recipiente seco até a coleta.
        </Text>
        <GradientActionButton
          variant="secondary"
          label="Ver mais na área Educação"
          icon="book-outline"
          onPress={() => navigation.navigate("Perfil", { screen: "EducacaoAmbiental" })}
        />
      </NeoCard>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  heroStat: { alignItems: "center", paddingVertical: 24, marginBottom: 8 },
  heroNum: { fontSize: 44, fontWeight: "900", color: colors.primary, letterSpacing: -1 },
  heroCaption: { marginTop: 8, fontSize: 15, color: colors.textMuted, textAlign: "center", paddingHorizontal: 12 },
  factTitle: { fontSize: 16, fontWeight: "800", color: colors.text, marginBottom: 8 },
  fact: { fontSize: 14, lineHeight: 21, color: colors.textMuted },
  factGap: { marginTop: 10 },
  cardGap: { marginTop: 16 },
});
