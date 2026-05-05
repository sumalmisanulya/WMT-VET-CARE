import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import { COLORS } from "../../theme/colors";

export default function ProductFormScreen({ route, navigation }) {
  const existing = route.params?.product;
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({ name: "", sku: "", category: "", supplier: "", costPrice: "", sellingPrice: "", stockQuantity: "0", reorderLevel: "0", unit: "", description: "" });

  useEffect(() => {
    Promise.all([api.getCategories(), api.getSuppliers()]).then(([c, s]) => { setCategories(c.data); setSuppliers(s.data); });
    if (existing) {
      setForm({
        name: existing.name || "",
        sku: existing.sku || "",
        category: existing.category?._id || existing.category || "",
        supplier: existing.supplier?._id || existing.supplier || "",
        costPrice: String(existing.costPrice || ""),
        sellingPrice: String(existing.sellingPrice || ""),
        stockQuantity: String(existing.stockQuantity || "0"),
        reorderLevel: String(existing.reorderLevel || "0"),
        unit: existing.unit || "",
        description: existing.description || ""
      });
    }
  }, [existing]);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const save = async () => {
    if (!form.name) { Alert.alert("Validation", "Name is required."); return; }
    try {
      const data = { ...form, costPrice: parseFloat(form.costPrice) || 0, sellingPrice: parseFloat(form.sellingPrice) || 0, stockQuantity: parseInt(form.stockQuantity) || 0, reorderLevel: parseInt(form.reorderLevel) || 0 };
      if (existing) { await api.updateProduct(existing._id, data); }
      else { await api.createProduct(data); }
      navigation.goBack();
    } catch { Alert.alert("Error", "Failed to save product."); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>{existing ? "Edit" : "Add"} Product</Text>
      {[["Name *", "name"], ["SKU", "sku"], ["Unit (e.g. pcs, ml)", "unit"]].map(([l, k]) => (
        <View key={k} style={styles.field}>
          <Text style={styles.label}>{l}</Text>
          <TextInput style={styles.input} value={form[k]} onChangeText={set(k)} placeholderTextColor={COLORS.textLight} />
        </View>
      ))}
      {[["Cost Price (Rs.)", "costPrice"], ["Selling Price (Rs.)", "sellingPrice"], ["Stock Quantity", "stockQuantity"], ["Reorder Level", "reorderLevel"]].map(([l, k]) => (
        <View key={k} style={styles.field}>
          <Text style={styles.label}>{l}</Text>
          <TextInput style={styles.input} value={form[k]} onChangeText={set(k)} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
        </View>
      ))}
      <Text style={styles.label}>Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        {categories.map((c) => (
          <TouchableOpacity key={c._id} style={[styles.chip, form.category === c._id && styles.chipActive]} onPress={() => set("category")(c._id)}>
            <Text style={[styles.chipText, form.category === c._id && styles.chipTextActive]}>{c.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={styles.label}>Supplier</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        {suppliers.map((s) => (
          <TouchableOpacity key={s._id} style={[styles.chip, form.supplier === s._id && styles.chipActive]} onPress={() => set("supplier")(s._id)}>
            <Text style={[styles.chipText, form.supplier === s._id && styles.chipTextActive]}>{s.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={styles.label}>Description</Text>
      <TextInput style={[styles.input, styles.textArea]} value={form.description} onChangeText={set("description")} multiline placeholderTextColor={COLORS.textLight} />
      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>{existing ? "Update" : "Add"} Product</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 12, color: COLORS.text },
  field: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted, marginBottom: 5 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 11, fontSize: 14, color: COLORS.text },
  textArea: { minHeight: 70, textAlignVertical: "top" },
  chip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 8 },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.textMuted, fontSize: 13 },
  chipTextActive: { color: COLORS.white, fontWeight: "700" },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 15, alignItems: "center", marginBottom: 32 },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 }
});
