import { useState } from "react";
import { Text, StyleSheet, View, TextInput, Pressable } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import NeoCard from "../../components/ui/NeoCard";
import GradientActionButton from "../../components/ui/GradientActionButton";
import ScreenScaffold from "../../components/ScreenScaffold";
import { TIPOS_LIXO } from "../../constants/materiais";
import { colors } from "../../theme";

export default function CadastroLixoScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const params = route.params ?? {};
  const [selecionados, setSelecionados] = useState({});
  const [qtd, setQtd] = useState("");

  const toggle = (id) => {
    setSelecionados((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const lista = TIPOS_LIXO.filter((t) => selecionados[t.id]).map((t) => t.label);

  return (
    <ScreenScaffold
      showBack
      title="Cadastro do lixo"
      subtitle="Informe o que será descartado e a quantidade aproximada."
      contentPaddingBottom={130}
    >
      <View style={styles.emojiGrid}>
        {TIPOS_LIXO.map((t) => (
          <Pressable key={t.id} onPress={() => toggle(t.id)} style={[styles.emojiCard, selecionados[t.id] && styles.emojiCardOn]}>
            <Text style={styles.bigEmoji}>{t.emoji}</Text>
            <Text style={styles.emojiLabel}>{t.label}</Text>
          </Pressable>
        ))}
      </View>

      <NeoCard delay={0} style={styles.cardGap}>
        <Text style={styles.label}>Quantidade aproximada</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 2 celulares, 1 notebook, caixa de pilhas"
          placeholderTextColor={colors.textMuted}
          value={qtd}
          onChangeText={setQtd}
          multiline
        />
      </NeoCard>

      <View style={styles.actions}>
        <GradientActionButton
          label="Revisar e confirmar pedido"
          icon="checkmark-circle-outline"
          onPress={() =>
            navigation.navigate("ConfirmacaoPedido", {
              ...params,
              materiais: lista,
              quantidadeTexto: qtd,
            })
          }
        />
      </View>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  emojiGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "space-between" },
  emojiCard: {
    width: "30%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 4,
  },
  emojiCardOn: { borderColor: colors.primary, backgroundColor: colors.accentSoft },
  bigEmoji: { fontSize: 28, marginBottom: 6 },
  emojiLabel: { fontSize: 11, fontWeight: "600", color: colors.text, textAlign: "center" },
  cardGap: { marginTop: 16 },
  label: { fontSize: 13, fontWeight: "700", color: colors.textMuted, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
    backgroundColor: "#fff",
    minHeight: 88,
    textAlignVertical: "top",
  },
  actions: { marginTop: 20 },
});
