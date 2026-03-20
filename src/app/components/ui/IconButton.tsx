import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/app/constant/theme/thme";

interface IconButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "filled" | "outline";
  color?: string;
  onPress?: () => void;
}

export default function IconButton({
  icon,
  size = "md",
  variant = "default",
  color = theme.colors.text.primary,
  onPress,
}: IconButtonProps) {
  const sizeValues = {
    sm: { button: 36, icon: 18 },
    md: { button: 44, icon: 22 },
    lg: { button: 52, icon: 26 },
  };

  const { button: buttonSize, icon: iconSize } = sizeValues[size];

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { width: buttonSize, height: buttonSize, borderRadius: buttonSize / 2 },
        variant === "filled" && { backgroundColor: `${color}15` },
        variant === "outline" && { borderWidth: 1, borderColor: theme.colors.border },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons name={icon} size={iconSize} color={color} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
  },
});
