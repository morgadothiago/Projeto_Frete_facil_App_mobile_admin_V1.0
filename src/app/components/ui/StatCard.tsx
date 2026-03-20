import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from "react-native";
import { theme } from "@/app/constant/theme/thme";

interface StatCardProps {
  icon: string;
  value: string | number;
  label: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  style?: ViewStyle;
  onPress?: () => void;
}

export default function StatCard({
  icon,
  value,
  label,
  trend,
  style,
  onPress,
}: StatCardProps) {
  const Wrapper = onPress ? TouchableOpacity : View;

  return (
    <Wrapper
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {trend && (
        <View style={[styles.trend, trend.isPositive ? styles.trendPositive : styles.trendNegative]}>
          <Text style={[styles.trendText, trend.isPositive ? styles.trendPositiveText : styles.trendNegativeText]}>
            {trend.isPositive ? "↑" : "↓"} {trend.value}
          </Text>
        </View>
      )}
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surfaces.surface,
    borderRadius: theme.radius.lg,
    padding: 16,
    alignItems: "center",
    flex: 1,
    ...theme.shadows.sm,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.brand.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  icon: {
    fontSize: 24,
  },
  value: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.fontSizes.xl,
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  label: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.xs,
    color: theme.colors.text.secondary,
    textAlign: "center",
  },
  trend: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.radius.sm,
  },
  trendPositive: {
    backgroundColor: "rgba(76, 175, 80, 0.1)",
  },
  trendNegative: {
    backgroundColor: "rgba(244, 67, 54, 0.1)",
  },
  trendText: {
    fontFamily: theme.fonts.medium,
    fontSize: theme.fontSizes.xs,
  },
  trendPositiveText: {
    color: theme.colors.status.success,
  },
  trendNegativeText: {
    color: theme.colors.status.error,
  },
});
