import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { theme } from "@/app/constant/theme/thme";
import { Card, MenuItem, GradientCard } from "@/app/components/ui";

export default function ProfileScreen() {
  const handleLogout = () => {
    Alert.alert(
      "Sair",
      "Tem certeza que deseja sair da sua conta?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sair",
          style: "destructive",
          onPress: () => router.replace("/(auth)/login"),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <GradientCard style={styles.header}>
          <View style={styles.profileInfo}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={40} color={theme.colors.brand.primary} />
            </View>
            <View style={styles.profileText}>
              <Text style={styles.name}>Administrador</Text>
              <Text style={styles.email}>admin@fretefacil.com</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>156</Text>
              <Text style={styles.statLabel}>Entregas</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>4.8</Text>
              <Text style={styles.statLabel}>Avaliação</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>1 ano</Text>
              <Text style={styles.statLabel}>Membro</Text>
            </View>
          </View>
        </GradientCard>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Conta</Text>
          <Card variant="elevated" padding="none">
            <MenuItem
              icon="person-outline"
              title="Editar Perfil"
              subtitle="Nome, email, telefone"
              onPress={() => {}}
            />
            <MenuItem
              icon="key-outline"
              title="Alterar Senha"
              subtitle="Atualize sua senha de segurança"
              onPress={() => {}}
            />
            <MenuItem
              icon="notifications-outline"
              title="Notificações"
              subtitle="Alertas e lembretes"
              onPress={() => {}}
              showArrow={false}
              rightElement={
                <View style={styles.toggleActive}>
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                </View>
              }
            />
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferências</Text>
          <Card variant="elevated" padding="none">
            <MenuItem
              icon="moon-outline"
              title="Tema"
              subtitle="Modo escuro"
              onPress={() => {}}
            />
            <MenuItem
              icon="language-outline"
              title="Idioma"
              subtitle="Português (Brasil)"
              onPress={() => {}}
            />
            <MenuItem
              icon="location-outline"
              title="Localização"
              subtitle="Permitir acesso"
              onPress={() => {}}
            />
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suporte</Text>
          <Card variant="elevated" padding="none">
            <MenuItem
              icon="help-circle-outline"
              title="Central de Ajuda"
              onPress={() => {}}
            />
            <MenuItem
              icon="chatbox-ellipses-outline"
              title="Fale Conosco"
              onPress={() => {}}
            />
            <MenuItem
              icon="shield-checkmark-outline"
              title="Política de Privacidade"
              onPress={() => {}}
            />
            <MenuItem
              icon="document-text-outline"
              title="Termos de Uso"
              onPress={() => {}}
            />
          </Card>
        </View>

        <View style={styles.section}>
          <Card variant="elevated" padding="none">
            <MenuItem
              icon="log-out-outline"
              title="Sair"
              variant="danger"
              showArrow={false}
              onPress={handleLogout}
            />
          </Card>
        </View>

        <Text style={styles.version}>FreteFácil Admin v1.0.0</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surfaces.background,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderRadius: 0,
  },
  profileInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  profileText: {
    flex: 1,
  },
  name: {
    fontFamily: theme.fonts.bold,
    fontSize: 22,
    color: "#FFFFFF",
    marginBottom: 4,
  },
  email: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.sm,
    color: "rgba(255,255,255,0.8)",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: theme.radius.md,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.fontSizes.lg,
    color: "#FFFFFF",
    marginBottom: 2,
  },
  statLabel: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.xs,
    color: "rgba(255,255,255,0.7)",
  },
  statDivider: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontFamily: theme.fonts.semibold,
    fontSize: theme.fontSizes.sm,
    color: theme.colors.text.secondary,
    marginBottom: 12,
    marginLeft: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  toggleActive: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.brand.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  version: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.xs,
    color: theme.colors.text.secondary,
    textAlign: "center",
    marginTop: 32,
    marginBottom: 20,
  },
});
