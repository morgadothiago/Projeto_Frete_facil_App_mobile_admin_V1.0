import { StyleSheet, ViewProps } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "@/app/constant/theme/thme";

interface GradientCardProps extends ViewProps {
  colors?: readonly [string, string, ...string[]];
}

export default function GradientCard({
  colors = [theme.colors.brand.primary, theme.colors.brand.primaryDark, "#082e2b"],
  style,
  children,
  ...props
}: GradientCardProps) {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={[styles.gradient, style]}
      {...props}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    borderRadius: theme.radius.lg,
    ...theme.shadows.md,
  },
});
