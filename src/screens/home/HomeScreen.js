import { Text, StyleSheet, View, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import HeroHeader from "../../components/ui/HeroHeader";
import NeoCard from "../../components/ui/NeoCard";
import GradientActionButton from "../../components/ui/GradientActionButton";
import ScreenScaffold from "../../components/ScreenScaffold";
import { APP_NAME } from "../../firestore/ecoColet";
import { useAuth } from "../../context/AuthContext";
import { colors } from "../../theme";

export default function HomeScreen() {
  const navigation = useNavigation();
  const { profile } = useAuth();
  const parceiro = profile?.role === "parceiro";

  return (
    <ScreenScaffold contentPaddingBottom={130}>
      <HeroHeader
        icon="leaf-outline"
        badge="Bem-vindo"
        title={APP_NAME}
        subtitle={
          parceiro
            ? "Área do coletor: veja doações disponíveis na aba Doações e use o mapa para pontos de descarte."
            : "Conectamos você a pontos de coleta e retirada de lixo eletrônico de forma segura e consciente."
        }
      />

      <NeoCard delay={80} style={styles.cardGap}>
        <Text style={styles.sectionLabel}>{parceiro ? "Coletor" : "Comece agora"}</Text>
        {parceiro ? (
          <GradientActionButton
            label="Ver doações disponíveis"
            icon="gift-outline"
            onPress={() => navigation.navigate("Coletas", { screen: "ColetorDoacoes" })}
          />
        ) : (
          <GradientActionButton
            label="Agendar coleta em casa"
            icon="calendar-outline"
            onPress={() =>
              navigation.navigate("Coletas", {
                screen: "AgendamentoColeta",
              })
            }
          />
        )}
        <View style={styles.secondaryRow}>
          <GradientActionButton
            variant="secondary"
            label="Ver mapa de pontos"
            icon="map-outline"
            onPress={() => navigation.navigate("Mapa")}
          />
        </View>
      </NeoCard>

      <NeoCard delay={140} style={styles.cardGap}>
        <Text style={styles.cardTitle}>Impacto ambiental</Text>
        <Text style={styles.cardBody}>
          Cada item descartado corretamente evita contaminação do solo e da água por metais pesados e substâncias tóxicas.
        </Text>
        <Pressable onPress={() => navigation.navigate("Impacto")} style={styles.linkBtn}>
          <Text style={styles.linkText}>Ver seu impacto →</Text>
        </Pressable>
      </NeoCard>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  cardGap: { marginTop: 18 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.textMuted,
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.textMuted,
  },
  secondaryRow: { marginTop: 12 },
  linkBtn: { marginTop: 14, alignSelf: "flex-start" },
  linkText: { fontSize: 15, fontWeight: "700", color: colors.primary },
});
