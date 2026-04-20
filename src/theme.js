import { DefaultTheme } from "@react-navigation/native";
import { Platform, StyleSheet } from "react-native";

export const colors = {
  primary: "#0D4F3C",
  primaryLight: "#1A6B52",
  accent: "#2DD4BF",
  accentSoft: "rgba(45, 212, 191, 0.18)",
  surface: "#F0F4F2",
  surfaceElevated: "#FFFFFF",
  text: "#0F172A",
  textMuted: "#64748B",
  border: "rgba(15, 23, 42, 0.08)",
  warning: "#D97706",
  danger: "#B91C1C",
  gradientHeroStart: "#0D4F3C",
  gradientHeroEnd: "#134E4A",
  mesh1: "rgba(45, 212, 191, 0.35)",
  mesh2: "rgba(13, 79, 60, 0.12)",
  mesh3: "rgba(99, 102, 241, 0.08)",
};

export const gradients = {
  screen: ["#E8F5F0", "#F0F9F6", "#F8FAFC"],
  hero: [colors.gradientHeroStart, colors.gradientHeroEnd],
  button: ["#0F766E", colors.primary],
};

export const shadows = StyleSheet.create({
  card: Platform.select({
    ios: {
      shadowColor: "#0F172A",
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.08,
      shadowRadius: 24,
    },
    android: { elevation: 6 },
    default: {},
  }),
  button: Platform.select({
    ios: {
      shadowColor: "#0D4F3C",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.35,
      shadowRadius: 16,
    },
    android: { elevation: 8 },
    default: {},
  }),
});

export const theme = {
  navigation: {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: colors.primary,
      background: colors.surface,
      card: "#FFFFFF",
      text: colors.text,
      border: colors.border,
    },
  },
};
