import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { theme } from "@/app/constant/theme/thme";
import { Button, Input } from "@/app/components/ui";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSend = () => {
    if (!email) {
      setError("Email é obrigatório");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Digite um email válido");
      return;
    }

    setLoading(true);
    setError("");
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <LinearGradient
      colors={[theme.colors.brand.primary, theme.colors.brand.primaryDark, "#0a3d36"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            
            <View style={styles.logoWrapper}>
              <View style={styles.logoRing}>
                <Ionicons name="key" size={40} color="#FFFFFF" />
              </View>
            </View>
            
            <Text style={styles.title}>Esqueceu a senha?</Text>
            <Text style={styles.subtitle}>
              {sent
                ? "Verifique seu email para redefinir"
                : "Digite seu email para receber instruções"}
            </Text>
          </View>

          <View style={styles.formCard}>
            {sent ? (
              <View style={styles.successContainer}>
                <View style={styles.successIcon}>
                  <Ionicons name="mail" size={40} color={theme.colors.status.success} />
                </View>
                <Text style={styles.successTitle}>Email enviado!</Text>
                <Text style={styles.successText}>
                  Enviamos instruções para {email}. Verifique sua caixa de entrada.
                </Text>
                <Button
                  title="Voltar ao login"
                  onPress={() => router.back()}
                  fullWidth
                  style={styles.button}
                />
              </View>
            ) : (
              <View style={styles.form}>
                <Input
                  label="Email"
                  placeholder="seu@email.com"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (error) setError("");
                  }}
                  error={error}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  leftIcon={
                    <Ionicons
                      name="mail"
                      size={20}
                      color={theme.colors.brand.primary}
                    />
                  }
                />

                <Button
                  title="Enviar instruções"
                  onPress={handleSend}
                  loading={loading}
                  fullWidth
                  size="lg"
                  style={styles.button}
                />

                <TouchableOpacity
                  style={styles.backToLogin}
                  onPress={() => router.back()}
                >
                  <Ionicons
                    name="arrow-back"
                    size={18}
                    color={theme.colors.brand.primary}
                  />
                  <Text style={styles.backToLoginText}>Voltar para login</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 50,
    paddingBottom: 40,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  backButton: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  logoWrapper: {
    marginBottom: 20,
    marginTop: 16,
  },
  logoRing: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontFamily: theme.fonts.bold,
    fontSize: 28,
    color: "#FFFFFF",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.md,
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    paddingHorizontal: 10,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 15,
  },
  form: {
    gap: 8,
  },
  button: {
    marginTop: 8,
  },
  backToLogin: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
    gap: 8,
  },
  backToLoginText: {
    fontFamily: theme.fonts.medium,
    fontSize: theme.fontSizes.md,
    color: theme.colors.brand.primary,
  },
  successContainer: {
    alignItems: "center",
  },
  successIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(76, 175, 80, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  successTitle: {
    fontFamily: theme.fonts.bold,
    fontSize: 22,
    color: theme.colors.text.primary,
    marginBottom: 12,
  },
  successText: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.md,
    color: theme.colors.text.secondary,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 8,
  },
});
