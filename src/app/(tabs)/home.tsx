import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { theme } from "@/app/constant/theme/thme";
import { Card, StatCard, ActionCard, GradientCard } from "@/app/components/ui";

export default function HomeScreen() {
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <GradientCard style={styles.header}>
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Olá, Admin!</Text>
              <Text style={styles.date}>{formattedDate}</Text>
            </View>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={() => {}}
            >
              <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
          </View>
        </GradientCard>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Visão Geral</Text>
          <View style={styles.statsGrid}>
            <StatCard
              icon="📦"
              value="24"
              label="Entregas Hoje"
              trend={{ value: "12%", isPositive: true }}
              style={styles.statCard}
            />
            <StatCard
              icon="🚚"
              value="8"
              label="Em Andamento"
              trend={{ value: "3%", isPositive: false }}
              style={styles.statCard}
            />
          </View>
          <View style={[styles.statsGrid, { marginTop: 12 }]}>
            <StatCard
              icon="✅"
              value="156"
              label="Concluídas"
              trend={{ value: "8%", isPositive: true }}
              style={styles.statCard}
            />
            <StatCard
              icon="⭐"
              value="4.8"
              label="Avaliação"
              style={styles.statCard}
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Ações Rápidas</Text>
          </View>
          <View style={styles.actionsGrid}>
            <ActionCard
              icon="add-circle-outline"
              title="Nova Entrega"
              color={theme.colors.brand.primary}
              onPress={() => {}}
              style={styles.actionCard}
            />
            <ActionCard
              icon="document-text-outline"
              title="Ver Todas"
              color="#FF9500"
              onPress={() => router.push("/(tabs)/orders")}
              style={styles.actionCard}
            />
            <ActionCard
              icon="analytics-outline"
              title="Relatórios"
              color="#5856D6"
              onPress={() => {}}
              style={styles.actionCard}
            />
            <ActionCard
              icon="settings-outline"
              title="Configurações"
              color={theme.colors.text.secondary}
              onPress={() => router.push("/(tabs)/profile")}
              style={styles.actionCard}
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Entregas Recentes</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Ver todas</Text>
            </TouchableOpacity>
          </View>
          <Card variant="elevated" padding="none">
            <RecentOrderItem
              id="#FF-2024"
              client="Maria Silva"
              address="Rua das Flores, 123 - São Paulo"
              status="Em andamento"
              statusColor={theme.colors.status.warning}
            />
            <View style={styles.divider} />
            <RecentOrderItem
              id="#FF-2023"
              client="João Santos"
              address="Av. Brasil, 456 - Rio de Janeiro"
              status="Entregue"
              statusColor={theme.colors.status.success}
            />
            <View style={styles.divider} />
            <RecentOrderItem
              id="#FF-2022"
              client="Ana Costa"
              address="Rua Nova, 789 - Belo Horizonte"
              status="Aguardando"
              statusColor={theme.colors.text.secondary}
            />
          </Card>
        </View>
      </ScrollView>
    </View>
  );
}

function RecentOrderItem({
  id,
  client,
  address,
  status,
  statusColor,
}: {
  id: string;
  client: string;
  address: string;
  status: string;
  statusColor: string;
}) {
  return (
    <View style={styles.orderItem}>
      <View style={styles.orderInfo}>
        <View style={styles.orderHeader}>
          <Text style={styles.orderId}>{id}</Text>
          <View style={[styles.statusBadge, { backgroundColor: `${statusColor}20` }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
          </View>
        </View>
        <Text style={styles.clientName}>{client}</Text>
        <Text style={styles.address} numberOfLines={1}>{address}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.colors.text.secondary} />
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
    borderRadius: 0,
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  greeting: {
    fontFamily: theme.fonts.bold,
    fontSize: 26,
    color: "#FFFFFF",
    marginBottom: 4,
  },
  date: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.sm,
    color: "rgba(255,255,255,0.8)",
    textTransform: "capitalize",
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  notificationBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.status.error,
    borderWidth: 2,
    borderColor: theme.colors.brand.primary,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: theme.fonts.semibold,
    fontSize: theme.fontSizes.lg,
    color: theme.colors.text.primary,
    marginBottom: 14,
  },
  seeAllText: {
    fontFamily: theme.fonts.medium,
    fontSize: theme.fontSizes.sm,
    color: theme.colors.brand.primary,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  actionCard: {
    width: "47%",
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginHorizontal: 16,
  },
  orderItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  orderInfo: {
    flex: 1,
  },
  orderHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 6,
  },
  orderId: {
    fontFamily: theme.fonts.semibold,
    fontSize: theme.fontSizes.sm,
    color: theme.colors.brand.primary,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.radius.sm,
  },
  statusText: {
    fontFamily: theme.fonts.medium,
    fontSize: 11,
  },
  clientName: {
    fontFamily: theme.fonts.medium,
    fontSize: theme.fontSizes.md,
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  address: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.sm,
    color: theme.colors.text.secondary,
  },
});
