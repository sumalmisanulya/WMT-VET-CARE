import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import StatusBadge from "../../components/StatusBadge";
import { COLORS } from "../../theme/colors";

export default function PurchasesScreen({ navigation }) {
  const [purchases, setPurchases] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => { const r = await api.getPurchases(); setPurchases(r.data); }, []);
  useEffect(() => { load(); }, [load]);
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const del = (id) => Alert.alert("Delete", "Delete this purchase?", [
    { text: "Cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { await api.deletePurchase(id); load(); } }
  ]);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("PurchaseForm", {})}>
        <Text style={styles.addBtnText}>+ New Purchase</Text>
      </TouchableOpacity>
      <FlatList
        data={purchases}
        keyExtractor={(i) => i._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        renderItem={({ item }) => (
          <Card>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.ref}>{item.referenceNo || "No Ref"}</Text>
                <Text style={styles.supplier}>Supplier: {item.supplier?.name}</Text>
                <Text style={styles.sub}>{new Date(item.purchaseDate).toLocaleDateString()} • {item.items?.length || 0} items</Text>
                <Text style={styles.amount}>Rs. {item.totalAmount?.toFixed(2)}</Text>
              </View>
              <View style={styles.actions}>
                <StatusBadge status={item.status} />
                <TouchableOpacity style={styles.viewBtn} onPress={() => navigation.navigate("PurchaseDetail", { id: item._id })}>
                  <Text style={styles.viewBtnText}>View</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => del(item._id)}><Text style={styles.del}>Del</Text></TouchableOpacity>
              </View>
            </View>
          </Card>
        )}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No purchases found.</Text>}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  addBtn: { backgroundColor: COLORS.primary, margin: 12, borderRadius: 8, padding: 12, alignItems: "center" },
  addBtnText: { color: COLORS.white, fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center" },
  ref: { fontWeight: "700", fontSize: 15, color: COLORS.text },
  supplier: { color: COLORS.textMuted, fontSize: 13, marginTop: 2 },
  sub: { color: COLORS.textLight, fontSize: 12, marginTop: 2 },
  amount: { color: COLORS.secondary, fontWeight: "700", marginTop: 4 },
  actions: { gap: 4, alignItems: "flex-end" },
  viewBtn: { backgroundColor: COLORS.info + "22", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, marginTop: 4 },
  viewBtnText: { color: COLORS.info, fontWeight: "700", fontSize: 12 },
  del: { color: COLORS.danger, fontWeight: "700", fontSize: 12 },
  empty: { textAlign: "center", padding: 40, color: COLORS.textMuted }
});
