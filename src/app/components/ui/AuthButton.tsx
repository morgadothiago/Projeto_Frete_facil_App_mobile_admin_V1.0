import { theme } from "@/app/constant/theme/thme";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

type AuthButtonProps = {
  label: string;
  onPress?: () => void;
  style?: ViewStyle;
};

export default function AuthButton({ label, onPress, style }: AuthButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <LinearGradient
        colors={["#FFFFFF", "#F5F7FA"]}
        style={styles.gradient}
      >
        <Text style={styles.text}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: theme.radius.md,
    overflow: "hidden",
  },
  gradient: {
    paddingVertical: 16,
    alignItems: "center",
    borderRadius: theme.radius.md,
  },
  text: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.fontSizes.lg,
    color: theme.colors.brand.primary,
  },
});
