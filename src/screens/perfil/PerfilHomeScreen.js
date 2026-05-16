import { useCallback, useEffect, useMemo, useState } from "react";
import { Text, StyleSheet, View, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import NeoCard from "../../components/ui/NeoCard";
import ScreenScaffold from "../../components/ScreenScaffold";
import { APP_NAME } from "../../firestore/ecoColet";
import { colors } from "../../theme";
import { useAuth } from "../../context/AuthContext";
import { fetchMorador } from "../../supabase/data";

const ITENS_BASE = [
  { key: "HistoricoColetas", title: "Histórico de coletas", icon: "time-outline", subtitle: "Pedidos anteriores", hideForParceiro: true },
  { key: "Notificacoes", title: "Notificações", icon: "notifications-outline", subtitle: "Lembretes e status" },
  { key: "Recompensas", title: "Pontos e recompensas", icon: "trophy-outline", subtitle: "Conquistas e ranking" },
  { key: "EducacaoAmbiental", title: "Educação ambiental", icon: "book-outline", subtitle: "Dicas e conteúdos" },
  { key: "Suporte", title: "Suporte / contato", icon: "chatbubbles-outline", subtitle: "Fale com a equipe" },
  { key: "Configuracoes", title: "Configurações", icon: "settings-outline", subtitle: "Conta e preferências" },
];

function formatEnd(m) {
  if (!m) return "Complete seu endereço em Configurações (dados salvos no Supabase).";
  const parts = [m.endereco_logradouro, m.endereco_numero, m.endereco_bairro].filter(Boolean).join(", ");
  return parts || "Endereço ainda não preenchido.";
}

export default function PerfilHomeScreen() {
  const navigation = useNavigation();
  const { user, profile } = useAuth();
  const [morador, setMorador] = useState(null);

  const carregarMorador = useCallback(async () => {
    if (!user?.id || profile?.role === "parceiro") {
      setMorador(null);
      return;
    }
    try {
      const m = await fetchMorador(user.id);
      setMorador(m);
    } catch {
      setMorador(null);
    }
  }, [user?.id, profile?.role]);

  useEffect(() => {
    carregarMorador();
  }, [carregarMorador]);

  const itensMenu = useMemo(
    () => ITENS_BASE.filter((i) => !(i.hideForParceiro && profile?.role === "parceiro")),
    [profile?.role]
  );

  const subtituloConta =
    profile?.role === "parceiro" ? "Conta de coletor parceiro — veja doações na aba correspondente." : `${APP_NAME} — seus dados e atalhos.`;

  return (
    <ScreenScaffold title="Perfil" subtitle={subtituloConta} contentPaddingBottom={130}>
      <NeoCard delay={0}>
        <View style={styles.avatarRow}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={32} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.nome}>{profile?.display_name ?? "Usuário"}</Text>
            <Text style={styles.email}>{user?.email ?? "—"}</Text>
            <Text style={styles.end}>
              {profile?.role === "parceiro" ? "Perfil de coletor parceiro" : formatEnd(morador)}
            </Text>
          </View>
        </View>
      </NeoCard>

      <Text style={styles.section}>Atalhos</Text>
      {itensMenu.map((item) => (
        <Pressable
          key={item.key}
          style={({ pressed }) => [styles.menuRow, pressed && { opacity: 0.85 }]}
          onPress={() => navigation.navigate(item.key)}
        >
          <View style={styles.menuIcon}>
            <Ionicons name={item.icon} size={22} color={colors.primary} />
          </View>
          <View style={styles.menuTxt}>
            <Text style={styles.menuTitle}>{item.title}</Text>
            <Text style={styles.menuSub}>{item.subtitle}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </Pressable>
      ))}
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  avatarRow: { flexDirection: "row", gap: 14, alignItems: "center" },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  nome: { fontSize: 18, fontWeight: "800", color: colors.text },
  email: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  end: { fontSize: 13, color: colors.text, marginTop: 6, maxWidth: 240 },
  section: {
    marginTop: 22,
    marginBottom: 10,
    fontSize: 13,
    fontWeight: "800",
    color: colors.textMuted,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  menuTxt: { flex: 1 },
  menuTitle: { fontSize: 15, fontWeight: "700", color: colors.text },
  menuSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
});
