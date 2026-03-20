import { theme } from "@/app/constant/theme/thme";
import { StyleSheet, View, ViewStyle } from "react-native";

type FormCardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
};

export default function FormCard({ children, style }: FormCardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surfaces.surface,
    borderRadius: theme.radius.lg,
    padding: 24,
    ...theme.shadows.lg,
  },
});
