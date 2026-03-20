import { theme } from "@/app/constant/theme/thme";
import { LinearGradient } from "expo-linear-gradient";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  ViewStyle,
} from "react-native";

type AuthGradientScreenProps = {
  children: React.ReactNode;
  contentStyle?: ViewStyle;
  centered?: boolean;
};

export default function AuthGradientScreen({
  children,
  contentStyle,
  centered = false,
}: AuthGradientScreenProps) {
  return (
    <LinearGradient
      colors={[theme.colors.brand.primary, theme.colors.brand.primaryDark, "#082e2b"]}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.gradient}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            centered && styles.centered,
            contentStyle,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  centered: {
    justifyContent: "center",
  },
});
