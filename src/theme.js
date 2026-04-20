import { DefaultTheme } from "@react-navigation/native";

export const colors = {
  primary: "#0D4F3C",
  primaryMuted: "#1A6B52",
  accent: "#2DD4BF",
  surface: "#F8FAF9",
  text: "#111827",
  textMuted: "#6B7280",
  border: "#E5E7EB",
  warning: "#D97706",
  danger: "#B91C1C",
};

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
