import { Platform, StyleSheet, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";

import { useAuth } from "../context/AuthContext";
import HomeScreen from "../screens/home/HomeScreen";
import MapaPontosScreen from "../screens/map/MapaPontosScreen";
import ColetasHubScreen from "../screens/coleta/ColetasHubScreen";
import AgendamentoColetaScreen from "../screens/coleta/AgendamentoColetaScreen";
import CadastroLixoScreen from "../screens/coleta/CadastroLixoScreen";
import ConfirmacaoPedidoScreen from "../screens/coleta/ConfirmacaoPedidoScreen";
import ColetorDoacoesScreen from "../screens/coleta/ColetorDoacoesScreen";
import ImpactoAmbientalScreen from "../screens/impacto/ImpactoAmbientalScreen";
import PerfilHomeScreen from "../screens/perfil/PerfilHomeScreen";
import HistoricoColetasScreen from "../screens/perfil/HistoricoColetasScreen";
import NotificacoesScreen from "../screens/perfil/NotificacoesScreen";
import RecompensasScreen from "../screens/perfil/RecompensasScreen";
import EducacaoAmbientalScreen from "../screens/perfil/EducacaoAmbientalScreen";
import SuporteScreen from "../screens/perfil/SuporteScreen";
import ConfiguracoesScreen from "../screens/perfil/ConfiguracoesScreen";
import { colors } from "../theme";

const Tab = createBottomTabNavigator();
const ColetasStack = createStackNavigator();
const PerfilStack = createStackNavigator();

function ColetasNavigator() {
  const { profile } = useAuth();

  if (profile?.role === "parceiro") {
    return (
      <ColetasStack.Navigator screenOptions={{ headerShown: false }}>
        <ColetasStack.Screen name="ColetorDoacoes" component={ColetorDoacoesScreen} />
      </ColetasStack.Navigator>
    );
  }

  return (
    <ColetasStack.Navigator screenOptions={{ headerShown: false }}>
      <ColetasStack.Screen name="ColetasHub" component={ColetasHubScreen} />
      <ColetasStack.Screen name="AgendamentoColeta" component={AgendamentoColetaScreen} />
      <ColetasStack.Screen name="CadastroLixo" component={CadastroLixoScreen} />
      <ColetasStack.Screen name="ConfirmacaoPedido" component={ConfirmacaoPedidoScreen} />
    </ColetasStack.Navigator>
  );
}

function PerfilNavigator() {
  return (
    <PerfilStack.Navigator screenOptions={{ headerShown: false }}>
      <PerfilStack.Screen name="PerfilHome" component={PerfilHomeScreen} />
      <PerfilStack.Screen name="HistoricoColetas" component={HistoricoColetasScreen} />
      <PerfilStack.Screen name="Notificacoes" component={NotificacoesScreen} />
      <PerfilStack.Screen name="Recompensas" component={RecompensasScreen} />
      <PerfilStack.Screen name="EducacaoAmbiental" component={EducacaoAmbientalScreen} />
      <PerfilStack.Screen name="Suporte" component={SuporteScreen} />
      <PerfilStack.Screen name="Configuracoes" component={ConfiguracoesScreen} />
    </PerfilStack.Navigator>
  );
}

export default function AppNavigator() {
  const insets = useSafeAreaInsets();
  const { profile } = useAuth();
  const coletasTabLabel = profile?.role === "parceiro" ? "Doações" : "Coletas";

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: "#94A3B8",
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ color, size }) => {
          const map = {
            Inicio: "home-outline",
            Mapa: "map-outline",
            Coletas: profile?.role === "parceiro" ? "gift-outline" : "calendar-outline",
            Impacto: "leaf-outline",
            Perfil: "person-outline",
          };
          return <Ionicons name={map[route.name]} size={size - 2} color={color} />;
        },
        tabBarStyle: [
          styles.tabBar,
          {
            marginBottom: Math.max(insets.bottom, 12),
            height: 62,
            paddingBottom: 10,
            paddingTop: 6,
          },
        ],
        tabBarBackground: () =>
          Platform.OS === "ios" ? (
            <BlurView intensity={80} tint="light" style={StyleSheet.absoluteFill} />
          ) : (
            <View
              style={[
                StyleSheet.absoluteFill,
                { backgroundColor: "rgba(255,255,255,0.94)", borderRadius: 26 },
              ]}
            />
          ),
      })}
    >
      <Tab.Screen name="Inicio" component={HomeScreen} options={{ title: "Início" }} />
      <Tab.Screen name="Mapa" component={MapaPontosScreen} options={{ title: "Mapa" }} />
      <Tab.Screen
        name="Coletas"
        component={ColetasNavigator}
        options={{ title: coletasTabLabel, tabBarLabel: coletasTabLabel }}
      />
      <Tab.Screen name="Impacto" component={ImpactoAmbientalScreen} options={{ title: "Impacto" }} />
      <Tab.Screen name="Perfil" component={PerfilNavigator} options={{ title: "Perfil" }} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    marginHorizontal: 18,
    borderRadius: 26,
    borderTopWidth: 0,
    paddingTop: 8,
    backgroundColor: Platform.OS === "ios" ? "transparent" : "rgba(255,255,255,0.96)",
    ...Platform.select({
      ios: {
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 18 },
        shadowOpacity: 0.12,
        shadowRadius: 28,
      },
      android: { elevation: 14 },
      default: {},
    }),
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.15,
  },
});
