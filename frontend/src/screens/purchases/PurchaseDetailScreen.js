import { useCallback, useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import StatusBadge from "../../components/StatusBadge";
import { COLORS } from "../../theme/colors";

export default function PurchaseDetailScreen({ route }) {
  const { id } = route.params;
  const [purchase, setPurchase] = useState(null);
  const [payAmt, setPayAmt] = useState("");

  const load = useCallback(async () => { const r = await api.getPurchase(id); setPurchase(r.data); }, [id]);
  useEffect(() => { load(); }, [load]);

  const addPayment = async () => {
    if (!payAmt) return;
    await api.addPurchasePayment(id, { amount: parseFloat(payAmt), paymentMethod: "cash" });
    setPayAmt(""); load();
  };

  if (!purchase) return <View style={styles.loading}><Text>Loading...</Text></View>;

  const paid = purchase.payments?.reduce((s, p) => s + p.amount, 0) || 0;
  const due = Math.max(0, purchase.totalAmount - paid);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>{purchase.referenceNo || "Purchase"}</Text>
      <Card>
        <Text style={styles.field}>Supplier: {purchase.supplier?.name}</Text>
        <Text style={styles.field}>Date: {new Date(purchase.purchaseDate).toLocaleDateString()}</Text>
        <Text style={styles.field}>Total: Rs. {purchase.totalAmount?.toFixed(2)}</Text>
        <Text style={styles.field}>Paid: Rs. {paid.toFixed(2)}</Text>
        <Text style={[styles.field, due > 0 && { color: COLORS.danger }]}>Due: Rs. {due.toFixed(2)}</Text>
        <StatusBadge status={purchase.status} />
        {purchase.additionalNotes ? <Text style={styles.notes}>{purchase.additionalNotes}</Text> : null}
      </Card>

      <Text style={styles.sectionTitle}>Items ({purchase.items?.length || 0})</Text>
      {purchase.items?.map((item, i) => (
        <Card key={i}>
          <Text style={styles.itemName}>{item.product?.name}</Text>
          <Text style={styles.field}>Qty: {item.quantity} × Rs. {item.unitCost} = Rs. {item.lineTotal?.toFixed(2)}</Text>
        </Card>
      ))}

      <Text style={styles.sectionTitle}>Payments ({purchase.payments?.length || 0})</Text>
      {purchase.payments?.map((p, i) => (
        <Card key={i}>
          <Text style={styles.field}>Rs. {p.amount} • {p.paymentMethod} • {new Date(p.paymentDate).toLocaleDateString()}</Text>
          {p.note ? <Text style={styles.notes}>{p.note}</Text> : null}
        </Card>
      ))}
      {due > 0 && (
        <View style={styles.payRow}>
          <TextInput style={[styles.input, { flex: 1 }]} placeholder="Payment amount" value={payAmt} onChangeText={setPayAmt} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
          <TouchableOpacity style={styles.payBtn} onPress={addPayment}>
            <Text style={styles.payBtnText}>Pay</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "800", color: COLORS.text, marginBottom: 12 },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: COLORS.textMuted, marginVertical: 10 },
  field: { color: COLORS.text, marginBottom: 4 },
  notes: { color: COLORS.textMuted, fontStyle: "italic", fontSize: 13 },
  itemName: { fontWeight: "700", color: COLORS.text },
  payRow: { flexDirection: "row", gap: 8, marginTop: 8 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 10, color: COLORS.text },
  payBtn: { backgroundColor: COLORS.secondary, borderRadius: 8, paddingHorizontal: 16, justifyContent: "center" },
  payBtnText: { color: COLORS.white, fontWeight: "700" }
});
