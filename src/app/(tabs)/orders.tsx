import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/app/constant/theme/thme";
import { Card, EmptyState, IconButton } from "@/app/components/ui";

const mockOrders = [
  {
    id: "FF-2024",
    client: "Maria Silva",
    address: "Rua das Flores, 123 - São Paulo",
    date: "20 Mar, 14:30",
    status: "Em andamento",
    statusColor: theme.colors.status.warning,
    price: "R$ 45,00",
  },
  {
    id: "FF-2023",
    client: "João Santos",
    address: "Av. Brasil, 456 - Rio de Janeiro",
    date: "20 Mar, 12:15",
    status: "Entregue",
    statusColor: theme.colors.status.success,
    price: "R$ 78,50",
  },
  {
    id: "FF-2022",
    client: "Ana Costa",
    address: "Rua Nova, 789 - Belo Horizonte",
    date: "19 Mar, 18:00",
    status: "Entregue",
    statusColor: theme.colors.status.success,
    price: "R$ 32,00",
  },
  {
    id: "FF-2021",
    client: "Pedro Oliveira",
    address: "Alameda dos Anjos, 321 - Curitiba",
    date: "19 Mar, 10:45",
    status: "Cancelada",
    statusColor: theme.colors.status.error,
    price: "R$ 56,00",
  },
];

const statusFilters = ["Todos", "Em andamento", "Entregue", "Cancelada"];

export default function OrdersScreen() {
  const [selectedFilter, setSelectedFilter] = useState("Todos");
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const filteredOrders = selectedFilter === "Todos"
    ? mockOrders
    : mockOrders.filter(order => order.status === selectedFilter);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Entregas</Text>
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.filters}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={statusFilters}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.filterList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedFilter === item && styles.filterChipActive,
              ]}
              onPress={() => setSelectedFilter(item)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === item && styles.filterTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.brand.primary}
          />
        }
        ListEmptyComponent={
          <EmptyState
            icon="cube-outline"
            title="Nenhuma entrega encontrada"
            description={`Não há entregas com status "${selectedFilter}"`}
          />
        }
        renderItem={({ item }) => (
          <Card variant="elevated" style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <View style={styles.orderIdContainer}>
                <Ionicons name="cube-outline" size={18} color={theme.colors.brand.primary} />
                <Text style={styles.orderId}>#{item.id}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: `${item.statusColor}20` }]}>
                <Text style={[styles.statusText, { color: item.statusColor }]}>
                  {item.status}
                </Text>
              </View>
            </View>

            <View style={styles.orderBody}>
              <Text style={styles.clientName}>{item.client}</Text>
              <View style={styles.addressRow}>
                <Ionicons name="location-outline" size={16} color={theme.colors.text.secondary} />
                <Text style={styles.address} numberOfLines={1}>{item.address}</Text>
              </View>
              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Ionicons name="time-outline" size={14} color={theme.colors.text.secondary} />
                  <Text style={styles.metaText}>{item.date}</Text>
                </View>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </View>

            <View style={styles.orderActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="eye-outline" size={20} color={theme.colors.brand.primary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="call-outline" size={20} color={theme.colors.brand.primary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="navigate-outline" size={20} color={theme.colors.brand.primary} />
              </TouchableOpacity>
            </View>
          </Card>
        )}
      />

      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surfaces.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: {
    fontFamily: theme.fonts.bold,
    fontSize: 28,
    color: theme.colors.text.primary,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.brand.primary,
    justifyContent: "center",
    alignItems: "center",
    ...theme.shadows.md,
  },
  filters: {
    marginBottom: 16,
  },
  filterList: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: theme.colors.surfaces.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: theme.colors.brand.primary,
    borderColor: theme.colors.brand.primary,
  },
  filterText: {
    fontFamily: theme.fonts.medium,
    fontSize: theme.fontSizes.sm,
    color: theme.colors.text.secondary,
  },
  filterTextActive: {
    color: "#FFFFFF",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  orderCard: {
    marginBottom: 16,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  orderIdContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  orderId: {
    fontFamily: theme.fonts.semibold,
    fontSize: theme.fontSizes.md,
    color: theme.colors.brand.primary,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.radius.sm,
  },
  statusText: {
    fontFamily: theme.fonts.medium,
    fontSize: 12,
  },
  orderBody: {
    gap: 8,
  },
  clientName: {
    fontFamily: theme.fonts.semibold,
    fontSize: theme.fontSizes.md,
    color: theme.colors.text.primary,
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  address: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.sm,
    color: theme.colors.text.secondary,
    flex: 1,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.xs,
    color: theme.colors.text.secondary,
  },
  price: {
    fontFamily: theme.fonts.semibold,
    fontSize: theme.fontSizes.md,
    color: theme.colors.brand.primary,
  },
  orderActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.brand.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.brand.primary,
    justifyContent: "center",
    alignItems: "center",
    ...theme.shadows.lg,
  },
});
