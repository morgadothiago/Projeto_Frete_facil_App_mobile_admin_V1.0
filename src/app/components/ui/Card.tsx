import { View, StyleSheet, ViewProps } from "react-native";
import { theme } from "@/app/constant/theme/thme";

interface CardProps extends ViewProps {
  variant?: "elevated" | "outlined" | "filled";
  padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({
  variant = "elevated",
  padding = "md",
  style,
  children,
  ...props
}: CardProps) {
  const paddingValues = {
    none: 0,
    sm: 12,
    md: 20,
    lg: 24,
  };

  const variantStyles = {
    elevated: styles.elevated,
    outlined: styles.outlined,
    filled: styles.filled,
  };

  return (
    <View
      style={[
        styles.base,
        variantStyles[variant],
        { padding: paddingValues[padding] },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaces.surface,
  },
  elevated: {
    ...theme.shadows.md,
  },
  outlined: {
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  filled: {
    backgroundColor: theme.colors.surfaces.background,
  },
});
