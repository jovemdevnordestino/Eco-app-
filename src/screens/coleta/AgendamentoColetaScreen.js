import { useState } from "react";
import { Text, StyleSheet, View, TextInput, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import NeoCard from "../../components/ui/NeoCard";
import GradientActionButton from "../../components/ui/GradientActionButton";
import ScreenScaffold from "../../components/ScreenScaffold";
import { TIPOS_LIXO } from "../../constants/materiais";
import { colors } from "../../theme";

export default function AgendamentoColetaScreen() {
  const navigation = useNavigation();
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [tipoId, setTipoId] = useState(null);

  return (
    <ScreenScaffold
      showBack
      title="Agendar coleta"
      subtitle="Retirada em casa — escolha data, horário e tipo principal de material."
      contentPaddingBottom={130}
    >
      <NeoCard delay={0}>
        <Text style={styles.label}>Data desejada</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 20/04/2026"
          placeholderTextColor={colors.textMuted}
          value={data}
          onChangeText={setData}
        />
        <Text style={styles.label}>Horário</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 14h – 17h"
          placeholderTextColor={colors.textMuted}
          value={hora}
          onChangeText={setHora}
        />
        <Text style={styles.label}>Tipo de material</Text>
        <View style={styles.tipoGrid}>
          {TIPOS_LIXO.slice(0, 6).map((t) => (
            <Pressable key={t.id} onPress={() => setTipoId(t.id)} style={[styles.tipoChip, tipoId === t.id && styles.tipoChipOn]}>
              <Text style={styles.tipoEmoji}>{t.emoji}</Text>
              <Text style={[styles.tipoTxt, tipoId === t.id && styles.tipoTxtOn]} numberOfLines={2}>
                {t.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </NeoCard>

      <View style={styles.actions}>
        <GradientActionButton
          label="Continuar para cadastro do lixo"
          icon="arrow-forward-outline"
          onPress={() => navigation.navigate("CadastroLixo", { data, hora, tipoId })}
        />
      </View>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 13, fontWeight: "700", color: colors.textMuted, marginBottom: 6, marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
    backgroundColor: "#fff",
  },
  tipoGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 8 },
  tipoChip: {
    width: "31%",
    minWidth: 100,
    padding: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  tipoChipOn: { borderColor: colors.primary, backgroundColor: colors.accentSoft },
  tipoEmoji: { fontSize: 22, marginBottom: 4 },
  tipoTxt: { fontSize: 11, fontWeight: "600", color: colors.text, textAlign: "center" },
  tipoTxtOn: { color: colors.primary },
  actions: { marginTop: 20 },
});
