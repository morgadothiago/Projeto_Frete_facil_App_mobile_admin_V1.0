import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "@/app/constant/theme/thme";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export default function Button({
  title,
  onPress,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  textStyle,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const sizeStyles = {
    sm: { paddingVertical: 10, paddingHorizontal: 16 },
    md: { paddingVertical: 14, paddingHorizontal: 24 },
    lg: { paddingVertical: 18, paddingHorizontal: 32 },
  };

  const textSizes = {
    sm: theme.fontSizes.sm,
    md: theme.fontSizes.md,
    lg: theme.fontSizes.lg,
  };

  if (variant === "primary") {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[fullWidth && styles.fullWidth, !isDisabled && styles.buttonShadow, style]}
      >
        <LinearGradient
          colors={
            isDisabled
              ? [theme.colors.border, theme.colors.border]
              : [theme.colors.brand.primary, theme.colors.brand.primaryDark]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.button, sizeStyles[size]]}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text
              style={[
                styles.buttonText,
                { fontSize: textSizes[size] },
                textStyle,
              ]}
            >
              {title}
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === "secondary") {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.8}
        style={[fullWidth && styles.fullWidth, style]}
      >
        <LinearGradient
          colors={
            isDisabled
              ? [theme.colors.surfaces.background, theme.colors.surfaces.background]
              : ["#FFFFFF", "#F5F7FA"]
          }
          style={[styles.button, sizeStyles[size]]}
        >
          {loading ? (
            <ActivityIndicator color={theme.colors.brand.primary} size="small" />
          ) : (
            <Text
              style={[
                styles.buttonTextSecondary,
                { fontSize: textSizes[size] },
                textStyle,
              ]}
            >
              {title}
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      style={[
        styles.button,
        sizeStyles[size],
        fullWidth && styles.fullWidth,
        variant === "outline" && styles.outlineButton,
        variant === "ghost" && styles.ghostButton,
        isDisabled && styles.disabledButton,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "outline" ? theme.colors.brand.primary : "#FFFFFF"}
          size="small"
        />
      ) : (
        <Text
          style={[
            variant === "outline" ? styles.outlineText : styles.ghostText,
            { fontSize: textSizes[size] },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonShadow: {
    shadowColor: theme.colors.brand.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    fontFamily: theme.fonts.semibold,
    color: "#FFFFFF",
  },
  buttonTextSecondary: {
    fontFamily: theme.fonts.semibold,
    color: theme.colors.brand.primary,
  },
  fullWidth: {
    width: "100%",
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: theme.colors.brand.primary,
  },
  outlineText: {
    fontFamily: theme.fonts.semibold,
    color: theme.colors.brand.primary,
  },
  ghostButton: {
    backgroundColor: "transparent",
  },
  ghostText: {
    fontFamily: theme.fonts.semibold,
    color: theme.colors.text.primary,
  },
  disabledButton: {
    opacity: 0.5,
  },
});
