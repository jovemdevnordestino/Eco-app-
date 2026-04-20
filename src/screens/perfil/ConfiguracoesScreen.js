import { useState } from "react";
import { Text, StyleSheet, View, Switch } from "react-native";
import NeoCard from "../../components/ui/NeoCard";
import ScreenScaffold from "../../components/ScreenScaffold";
import { colors } from "../../theme";

export default function ConfiguracoesScreen() {
  const [notif, setNotif] = useState(true);

  return (
    <ScreenScaffold
      showBack
      title="Configurações"
      subtitle="Notificações, endereço e preferências do app."
      contentPaddingBottom={130}
    >
      <NeoCard delay={0}>
        <View style={styles.row}>
          <View style={styles.flex}>
            <Text style={styles.label}>Notificações push</Text>
            <Text style={styles.hint}>Lembretes e atualizações de coleta</Text>
          </View>
          <Switch
            value={notif}
            onValueChange={setNotif}
            trackColor={{ false: "#ccc", true: colors.accentSoft }}
            thumbColor={notif ? colors.primary : "#f4f3f4"}
          />
        </View>
      </NeoCard>

      <NeoCard delay={80} style={styles.gap}>
        <Text style={styles.label}>Endereço para coleta</Text>
        <Text style={styles.fakeInput}>Rua Exemplo, 123 — Centro</Text>
        <Text style={styles.editHint}>Edição completa em versão com login e Firebase.</Text>
      </NeoCard>

      <NeoCard delay={120} style={styles.gap}>
        <Text style={styles.label}>Preferências</Text>
        <Text style={styles.hint}>Idioma, tema claro/escuro e acessibilidade — em breve.</Text>
      </NeoCard>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  flex: { flex: 1 },
  label: { fontSize: 15, fontWeight: "700", color: colors.text },
  hint: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
  gap: { marginTop: 12 },
  fakeInput: {
    marginTop: 10,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#fff",
    fontSize: 15,
    color: colors.text,
  },
  editHint: { marginTop: 8, fontSize: 12, color: colors.textMuted },
});
