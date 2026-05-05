import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import { COLORS } from "../../theme/colors";

export default function PurchaseFormScreen({ navigation }) {
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [supplier, setSupplier] = useState("");
  const [referenceNo, setReferenceNo] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState([]);
  const [selProduct, setSelProduct] = useState("");
  const [qty, setQty] = useState("1");
  const [unitCost, setUnitCost] = useState("");

  useEffect(() => {
    Promise.all([api.getSuppliers(), api.getProducts()]).then(([s, p]) => { setSuppliers(s.data); setProducts(p.data); });
  }, []);

  const addItem = () => {
    if (!selProduct || !qty || !unitCost) { Alert.alert("Validation", "Select product, qty and cost."); return; }
    const product = products.find((p) => p._id === selProduct);
    const quantity = parseInt(qty);
    const cost = parseFloat(unitCost);
    setItems((prev) => [...prev, { product: selProduct, productName: product?.name, quantity, unitCost: cost, lineTotal: quantity * cost }]);
    setSelProduct(""); setQty("1"); setUnitCost("");
  };

  const removeItem = (idx) => setItems((prev) => prev.filter((_, i) => i !== idx));

  const total = items.reduce((s, i) => s + i.lineTotal, 0);

  const save = async () => {
    if (!supplier || items.length === 0) { Alert.alert("Validation", "Supplier and at least one item required."); return; }
    try {
      await api.createPurchase({ supplier, referenceNo, additionalNotes: notes, totalAmount: total, status: "received", items: items.map((i) => ({ product: i.product, quantity: i.quantity, unitCost: i.unitCost, lineTotal: i.lineTotal })) });
      navigation.goBack();
    } catch { Alert.alert("Error", "Failed to create purchase."); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>New Purchase</Text>
      <Text style={styles.label}>Supplier *</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        {suppliers.map((s) => (
          <TouchableOpacity key={s._id} style={[styles.chip, supplier === s._id && styles.chipActive]} onPress={() => setSupplier(s._id)}>
            <Text style={[styles.chipText, supplier === s._id && styles.chipTextActive]}>{s.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={styles.label}>Reference No</Text>
      <TextInput style={styles.input} value={referenceNo} onChangeText={setReferenceNo} placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Notes</Text>
      <TextInput style={[styles.input, styles.textArea]} value={notes} onChangeText={setNotes} multiline placeholderTextColor={COLORS.textLight} />

      <Text style={styles.sectionTitle}>Add Items</Text>
      <Text style={styles.label}>Product</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>
        {products.map((p) => (
          <TouchableOpacity key={p._id} style={[styles.chip, selProduct === p._id && styles.chipActive]} onPress={() => setSelProduct(p._id)}>
            <Text style={[styles.chipText, selProduct === p._id && styles.chipTextActive]}>{p.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View style={styles.inlineRow}>
        <TextInput style={[styles.input, { flex: 1 }]} placeholder="Qty" value={qty} onChangeText={setQty} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
        <TextInput style={[styles.input, { flex: 1.5 }]} placeholder="Unit Cost" value={unitCost} onChangeText={setUnitCost} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
        <TouchableOpacity style={styles.addItemBtn} onPress={addItem}><Text style={styles.addItemBtnText}>+</Text></TouchableOpacity>
      </View>

      {items.map((item, i) => (
        <View key={i} style={styles.itemRow}>
          <Text style={styles.itemName}>{item.productName}</Text>
          <Text style={styles.itemDetail}>{item.quantity} × Rs.{item.unitCost} = Rs.{item.lineTotal.toFixed(2)}</Text>
          <TouchableOpacity onPress={() => removeItem(i)}><Text style={styles.del}>✕</Text></TouchableOpacity>
        </View>
      ))}

      <Text style={styles.total}>Total: Rs. {total.toFixed(2)}</Text>
      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>Create Purchase</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 14, color: COLORS.text },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted, marginBottom: 5 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 11, marginBottom: 14, fontSize: 14, color: COLORS.text },
  textArea: { minHeight: 60, textAlignVertical: "top" },
  chip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 8 },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.textMuted, fontSize: 13 },
  chipTextActive: { color: COLORS.white, fontWeight: "700" },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: COLORS.primary, marginBottom: 10 },
  inlineRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  addItemBtn: { backgroundColor: COLORS.primary, borderRadius: 8, width: 40, height: 44, justifyContent: "center", alignItems: "center", marginBottom: 14 },
  addItemBtnText: { color: COLORS.white, fontSize: 22, fontWeight: "700" },
  itemRow: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.white, borderRadius: 8, padding: 10, marginBottom: 6, borderWidth: 1, borderColor: COLORS.border },
  itemName: { flex: 1, fontWeight: "600", color: COLORS.text },
  itemDetail: { color: COLORS.textMuted, fontSize: 12, marginRight: 8 },
  del: { color: COLORS.danger, fontWeight: "700" },
  total: { fontSize: 18, fontWeight: "800", color: COLORS.secondary, textAlign: "right", marginVertical: 12 },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 15, alignItems: "center", marginBottom: 32 },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 }
});
