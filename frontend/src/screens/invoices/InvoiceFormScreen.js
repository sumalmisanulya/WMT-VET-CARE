import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import { COLORS } from "../../theme/colors";

export default function InvoiceFormScreen({ navigation }) {
  const [patients, setPatients] = useState([]);
  const [treatments, setTreatments] = useState([]);
  const [products, setProducts] = useState([]);
  const [patientId, setPatientId] = useState("");
  const [discount, setDiscount] = useState("0");
  const [tax, setTax] = useState("0");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [itemType, setItemType] = useState("treatment");
  const [itemQty, setItemQty] = useState("1");
  const [itemPrice, setItemPrice] = useState("");

  useEffect(() => {
    Promise.all([api.getPatients(), api.getTreatments(), api.getProducts()]).then(([p, t, pr]) => {
      setPatients(p.data); setTreatments(t.data); setProducts(pr.data);
    });
  }, []);

  const addItem = () => {
    if (!itemName || !itemPrice) { Alert.alert("Validation", "Item name and price required."); return; }
    const qty = parseInt(itemQty) || 1;
    const price = parseFloat(itemPrice);
    setItems((prev) => [...prev, { itemName, itemType, quantity: qty, unitPrice: price, totalPrice: qty * price }]);
    setItemName(""); setItemPrice(""); setItemQty("1");
  };

  const removeItem = (idx) => setItems((prev) => prev.filter((_, i) => i !== idx));
  const subtotal = items.reduce((s, i) => s + i.totalPrice, 0);
  const disc = parseFloat(discount) || 0;
  const taxAmt = parseFloat(tax) || 0;
  const grand = subtotal - disc + taxAmt;

  const save = async () => {
    if (items.length === 0) { Alert.alert("Validation", "Add at least one item."); return; }
    try {
      await api.createInvoice({ patient: patientId || undefined, customerName: "", totalAmount: subtotal, discount: disc, tax: taxAmt, grandTotal: grand, paymentMethod, status: "pending", items });
      navigation.goBack();
    } catch { Alert.alert("Error", "Failed to create invoice."); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>New Invoice</Text>
      <Text style={styles.label}>Patient (optional)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        <TouchableOpacity style={[styles.chip, patientId === "" && styles.chipActive]} onPress={() => setPatientId("")}>
          <Text style={[styles.chipText, patientId === "" && styles.chipTextActive]}>None</Text>
        </TouchableOpacity>
        {patients.map((p) => (
          <TouchableOpacity key={p._id} style={[styles.chip, patientId === p._id && styles.chipActive]} onPress={() => setPatientId(p._id)}>
            <Text style={[styles.chipText, patientId === p._id && styles.chipTextActive]}>{p.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Add Items</Text>
      <View style={styles.typeRow}>
        {["treatment", "product", "lab", "other"].map((t) => (
          <TouchableOpacity key={t} style={[styles.chip, itemType === t && styles.chipActive]} onPress={() => setItemType(t)}>
            <Text style={[styles.chipText, itemType === t && styles.chipTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {itemType === "treatment" && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>
          {treatments.map((t) => (
            <TouchableOpacity key={t._id} style={styles.chip} onPress={() => { setItemName(t.name); setItemPrice(String(t.price)); }}>
              <Text style={styles.chipText}>{t.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
      {itemType === "product" && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>
          {products.map((p) => (
            <TouchableOpacity key={p._id} style={styles.chip} onPress={() => { setItemName(p.name); setItemPrice(String(p.sellingPrice)); }}>
              <Text style={styles.chipText}>{p.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
      <TextInput style={styles.input} placeholder="Item name" value={itemName} onChangeText={setItemName} placeholderTextColor={COLORS.textLight} />
      <View style={styles.inlineRow}>
        <TextInput style={[styles.input, { flex: 1 }]} placeholder="Qty" value={itemQty} onChangeText={setItemQty} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
        <TextInput style={[styles.input, { flex: 1.5 }]} placeholder="Unit Price" value={itemPrice} onChangeText={setItemPrice} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
        <TouchableOpacity style={styles.addItemBtn} onPress={addItem}><Text style={styles.addItemBtnText}>+</Text></TouchableOpacity>
      </View>
      {items.map((item, i) => (
        <View key={i} style={styles.itemRow}>
          <Text style={styles.itemName}>{item.itemName}</Text>
          <Text style={styles.itemDetail}>{item.quantity} × Rs.{item.unitPrice} = Rs.{item.totalPrice.toFixed(2)}</Text>
          <TouchableOpacity onPress={() => removeItem(i)}><Text style={styles.del}>✕</Text></TouchableOpacity>
        </View>
      ))}

      <View style={styles.summaryBox}>
        <Text style={styles.summaryLine}>Subtotal: Rs. {subtotal.toFixed(2)}</Text>
        <View style={styles.inlineRow}>
          <Text style={styles.label}>Discount:</Text>
          <TextInput style={[styles.input, styles.smallInput]} value={discount} onChangeText={setDiscount} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
          <Text style={styles.label}>Tax:</Text>
          <TextInput style={[styles.input, styles.smallInput]} value={tax} onChangeText={setTax} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
        </View>
        <Text style={styles.grandTotal}>Grand Total: Rs. {grand.toFixed(2)}</Text>
      </View>

      <Text style={styles.label}>Payment Method</Text>
      <View style={styles.typeRow}>
        {["cash", "card", "bank_transfer", "cheque"].map((m) => (
          <TouchableOpacity key={m} style={[styles.chip, paymentMethod === m && styles.chipActive]} onPress={() => setPaymentMethod(m)}>
            <Text style={[styles.chipText, paymentMethod === m && styles.chipTextActive]}>{m.replace("_", " ")}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>Create Invoice</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 14, color: COLORS.text },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted, marginBottom: 5 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 11, marginBottom: 12, fontSize: 14, color: COLORS.text },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: COLORS.primary, marginBottom: 10 },
  chip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 8 },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.textMuted, fontSize: 13 },
  chipTextActive: { color: COLORS.white, fontWeight: "700" },
  typeRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 12 },
  inlineRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  addItemBtn: { backgroundColor: COLORS.primary, borderRadius: 8, width: 40, height: 44, justifyContent: "center", alignItems: "center", marginBottom: 12 },
  addItemBtnText: { color: COLORS.white, fontSize: 22, fontWeight: "700" },
  itemRow: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.white, borderRadius: 8, padding: 10, marginBottom: 6, borderWidth: 1, borderColor: COLORS.border },
  itemName: { flex: 1, fontWeight: "600", color: COLORS.text },
  itemDetail: { color: COLORS.textMuted, fontSize: 12, marginRight: 8 },
  del: { color: COLORS.danger, fontWeight: "700" },
  summaryBox: { backgroundColor: COLORS.white, borderRadius: 10, padding: 14, borderWidth: 1, borderColor: COLORS.border, marginVertical: 12 },
  summaryLine: { color: COLORS.textMuted, marginBottom: 8 },
  smallInput: { width: 70, marginBottom: 0 },
  grandTotal: { fontSize: 18, fontWeight: "800", color: COLORS.secondary, marginTop: 8 },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 15, alignItems: "center", marginBottom: 32 },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 }
});
