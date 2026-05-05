import { useCallback, useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import StatusBadge from "../../components/StatusBadge";
import { COLORS } from "../../theme/colors";

export default function InvoiceDetailScreen({ route }) {
  const { id } = route.params;
  const [invoice, setInvoice] = useState(null);
  const [payAmt, setPayAmt] = useState("");

  const load = useCallback(async () => { const r = await api.getInvoice(id); setInvoice(r.data); }, [id]);
  useEffect(() => { load(); }, [load]);

  const addPayment = async () => {
    if (!payAmt) return;
    await api.addInvoicePayment(id, { amount: parseFloat(payAmt), paymentMethod: "cash" });
    setPayAmt(""); load();
  };

  if (!invoice) return <View style={styles.loading}><Text>Loading...</Text></View>;

  const paid = invoice.payments?.reduce((s, p) => s + p.amount, 0) || 0;
  const due = Math.max(0, invoice.grandTotal - paid);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.invNo}>{invoice.invoiceNumber}</Text>
      <Card>
        <Text style={styles.field}>Patient: {invoice.patient?.name || invoice.customerName}</Text>
        {invoice.patient?.ownerName ? <Text style={styles.field}>Owner: {invoice.patient.ownerName}</Text> : null}
        <Text style={styles.field}>Date: {new Date(invoice.date).toLocaleDateString()}</Text>
        <Text style={styles.field}>Sub Total: Rs. {invoice.totalAmount?.toFixed(2)}</Text>
        <Text style={styles.field}>Discount: Rs. {invoice.discount?.toFixed(2) || "0.00"}</Text>
        <Text style={styles.field}>Tax: Rs. {invoice.tax?.toFixed(2) || "0.00"}</Text>
        <Text style={[styles.field, styles.bold]}>Grand Total: Rs. {invoice.grandTotal?.toFixed(2)}</Text>
        <Text style={styles.field}>Paid: Rs. {paid.toFixed(2)}</Text>
        <Text style={[styles.field, due > 0 && { color: COLORS.danger }]}>Due: Rs. {due.toFixed(2)}</Text>
        <StatusBadge status={invoice.status} />
      </Card>

      <Text style={styles.sectionTitle}>Items</Text>
      {invoice.items?.map((item, i) => (
        <Card key={i}>
          <Text style={styles.itemName}>{item.itemName}</Text>
          <Text style={styles.itemDetail}>{item.quantity} × Rs. {item.unitPrice} = Rs. {item.totalPrice?.toFixed(2)}</Text>
          <Text style={styles.itemType}>{item.itemType}</Text>
        </Card>
      ))}

      <Text style={styles.sectionTitle}>Payments</Text>
      {invoice.payments?.map((p, i) => (
        <Card key={i}>
          <Text style={styles.field}>Rs. {p.amount} • {p.paymentMethod} • {new Date(p.paymentDate).toLocaleDateString()}</Text>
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
  invNo: { fontSize: 20, fontWeight: "800", color: COLORS.primary, marginBottom: 12 },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: COLORS.textMuted, marginVertical: 10 },
  field: { color: COLORS.text, marginBottom: 4 },
  bold: { fontWeight: "700", fontSize: 15 },
  itemName: { fontWeight: "700", color: COLORS.text },
  itemDetail: { color: COLORS.textMuted, fontSize: 13 },
  itemType: { color: COLORS.info, fontSize: 11, marginTop: 2 },
  payRow: { flexDirection: "row", gap: 8, marginTop: 8 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 10, color: COLORS.text },
  payBtn: { backgroundColor: COLORS.secondary, borderRadius: 8, paddingHorizontal: 16, justifyContent: "center" },
  payBtnText: { color: COLORS.white, fontWeight: "700" }
});
