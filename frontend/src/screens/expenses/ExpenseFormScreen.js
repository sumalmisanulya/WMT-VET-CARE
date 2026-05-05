import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import { COLORS } from "../../theme/colors";

export default function ExpenseFormScreen({ route, navigation }) {
  const categories = route.params?.categories || [];
  const [form, setForm] = useState({ category: "", amount: "", date: new Date().toISOString().split("T")[0], referenceNo: "", description: "", paymentMethod: "cash" });
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async () => {
    if (!form.amount) { Alert.alert("Validation", "Amount is required."); return; }
    try {
      await api.createExpense({ ...form, amount: parseFloat(form.amount) || 0, category: form.category || undefined });
      navigation.goBack();
    } catch { Alert.alert("Error", "Failed to save expense."); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>New Expense</Text>
      <Text style={styles.label}>Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        {categories.map((c) => (
          <TouchableOpacity key={c._id} style={[styles.chip, form.category === c._id && styles.chipActive]} onPress={() => set("category")(c._id)}>
            <Text style={[styles.chipText, form.category === c._id && styles.chipTextActive]}>{c.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={styles.label}>Amount (Rs.) *</Text>
      <TextInput style={styles.input} value={form.amount} onChangeText={set("amount")} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={form.date} onChangeText={set("date")} placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Reference No</Text>
      <TextInput style={styles.input} value={form.referenceNo} onChangeText={set("referenceNo")} placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Description</Text>
      <TextInput style={[styles.input, styles.textArea]} value={form.description} onChangeText={set("description")} multiline placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Payment Method</Text>
      <View style={styles.radioRow}>
        {["cash", "card", "bank_transfer", "cheque"].map((m) => (
          <TouchableOpacity key={m} style={[styles.chip, form.paymentMethod === m && styles.chipActive]} onPress={() => set("paymentMethod")(m)}>
            <Text style={[styles.chipText, form.paymentMethod === m && styles.chipTextActive]}>{m.replace("_", " ")}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>Add Expense</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 16, color: COLORS.text },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted, marginBottom: 5 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 11, marginBottom: 14, fontSize: 14, color: COLORS.text },
  textArea: { minHeight: 70, textAlignVertical: "top" },
  chip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 8 },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.textMuted, fontSize: 13 },
  chipTextActive: { color: COLORS.white, fontWeight: "700" },
  radioRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 14 },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 15, alignItems: "center", marginBottom: 32 },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 }
});
