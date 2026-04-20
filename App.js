import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";

import MoradorHome from "./src/screens/morador/MoradorHome";
import CatadorPainel from "./src/screens/catador/CatadorPainel";
import AdminResumo from "./src/screens/admin/AdminResumo";
import { theme } from "./src/theme";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={theme.navigation}>
        <Tab.Navigator
          screenOptions={{
            headerTitleStyle: { fontWeight: "600" },
            tabBarActiveTintColor: "#0D4F3C",
            tabBarInactiveTintColor: "#6B7280",
          }}
        >
          <Tab.Screen
            name="Morador"
            component={MoradorHome}
            options={{ title: "Doador" }}
          />
          <Tab.Screen
            name="Catador"
            component={CatadorPainel}
            options={{ title: "Parceiro" }}
          />
          <Tab.Screen
            name="Admin"
            component={AdminResumo}
            options={{ title: "Ponto / Gestão" }}
          />
        </Tab.Navigator>
      </NavigationContainer>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
