import { useState } from "react";
import { Text, StyleSheet, View, Switch, Alert } from "react-native";
import NeoCard from "../../components/ui/NeoCard";
import ScreenScaffold from "../../components/ScreenScaffold";
import GradientActionButton from "../../components/ui/GradientActionButton";
import { useAuth } from "../../context/AuthContext";
import { colors } from "../../theme";

export default function ConfiguracoesScreen() {
  const { signOut, user } = useAuth();
  const [notif, setNotif] = useState(true);

  function sair() {
    Alert.alert("Sair", "Deseja encerrar a sessão?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sair", style: "destructive", onPress: () => signOut() },
    ]);
  }

  return (
    <ScreenScaffold
      showBack
      title="Configurações"
      subtitle="Notificações locais e sessão (dados de morador/endereço podem ser expandidos depois)."
      contentPaddingBottom={130}
    >
      <NeoCard delay={0}>
        <Text style={styles.label}>Conta</Text>
        <Text style={styles.fakeInput}>{user?.email ?? "—"}</Text>
      </NeoCard>

      <NeoCard delay={60}>
        <View style={styles.row}>
          <View style={styles.flex}>
            <Text style={styles.label}>Notificações (preferência local)</Text>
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

      <NeoCard delay={100} style={styles.gap}>
        <Text style={styles.label}>Endereço para coleta</Text>
        <Text style={styles.hint}>
          O resumo do endereço nas doações usa os campos da tabela moradores no Supabase. Você pode atualizá-los via SQL
          ou em uma próxima versão do app com formulário aqui.
        </Text>
      </NeoCard>

      <View style={styles.gap} />
      <GradientActionButton label="Sair da conta" icon="log-out-outline" variant="secondary" onPress={sair} />
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  flex: { flex: 1 },
  label: { fontSize: 15, fontWeight: "700", color: colors.text },
  hint: { fontSize: 13, color: colors.textMuted, marginTop: 4, lineHeight: 18 },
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
});
