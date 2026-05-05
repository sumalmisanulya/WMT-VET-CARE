import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import StatusBadge from "../../components/StatusBadge";
import { COLORS } from "../../theme/colors";

export default function InvoicesScreen({ navigation }) {
  const [invoices, setInvoices] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => { const r = await api.getInvoices(); setInvoices(r.data); }, []);
  useEffect(() => { load(); }, [load]);
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const del = (id) => Alert.alert("Delete", "Delete this invoice?", [
    { text: "Cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { await api.deleteInvoice(id); load(); } }
  ]);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("InvoiceForm", {})}>
        <Text style={styles.addBtnText}>+ New Invoice</Text>
      </TouchableOpacity>
      <FlatList
        data={invoices}
        keyExtractor={(i) => i._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        renderItem={({ item }) => {
          const paid = item.payments?.reduce((s, p) => s + p.amount, 0) || 0;
          const due = Math.max(0, item.grandTotal - paid);
          return (
            <Card>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.invNo}>{item.invoiceNumber}</Text>
                  <Text style={styles.patient}>{item.patient?.name || item.customerName}</Text>
                  <Text style={styles.sub}>{new Date(item.date).toLocaleDateString()} • {item.items?.length || 0} items</Text>
                  <Text style={styles.amount}>Rs. {item.grandTotal?.toFixed(2)}</Text>
                  {due > 0 ? <Text style={styles.due}>Due: Rs. {due.toFixed(2)}</Text> : null}
                </View>
                <View style={styles.actions}>
                  <StatusBadge status={item.status} />
                  <TouchableOpacity style={styles.viewBtn} onPress={() => navigation.navigate("InvoiceDetail", { id: item._id })}>
                    <Text style={styles.viewBtnText}>View</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => del(item._id)}><Text style={styles.del}>Del</Text></TouchableOpacity>
                </View>
              </View>
            </Card>
          );
        }}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No invoices found.</Text>}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  addBtn: { backgroundColor: COLORS.primary, margin: 12, borderRadius: 8, padding: 12, alignItems: "center" },
  addBtnText: { color: COLORS.white, fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center" },
  invNo: { fontWeight: "800", fontSize: 14, color: COLORS.primary },
  patient: { fontWeight: "700", fontSize: 14, color: COLORS.text, marginTop: 2 },
  sub: { color: COLORS.textLight, fontSize: 12, marginTop: 2 },
  amount: { color: COLORS.secondary, fontWeight: "700", marginTop: 4 },
  due: { color: COLORS.danger, fontSize: 12, fontWeight: "600" },
  actions: { gap: 4, alignItems: "flex-end" },
  viewBtn: { backgroundColor: COLORS.info + "22", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, marginTop: 4 },
  viewBtnText: { color: COLORS.info, fontWeight: "700", fontSize: 12 },
  del: { color: COLORS.danger, fontWeight: "700", fontSize: 12 },
  empty: { textAlign: "center", padding: 40, color: COLORS.textMuted }
});
