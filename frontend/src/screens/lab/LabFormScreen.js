import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import { COLORS } from "../../theme/colors";

export default function LabFormScreen({ route, navigation }) {
  const existing = route.params?.lab;
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ patient: "", type: "", testType: "", labName: "", price: "", notes: "" });

  useEffect(() => {
    api.getPatients().then((r) => setPatients(r.data));
    if (existing) {
      setForm({
        patient: existing.patient?._id || existing.patient || "",
        type: existing.type || "",
        testType: existing.testType || "",
        labName: existing.labName || "",
        price: String(existing.price || ""),
        notes: existing.notes || ""
      });
    }
  }, [existing]);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async () => {
    if (!form.patient || !form.type) { Alert.alert("Validation", "Patient and type are required."); return; }
    try {
      await api.createLab({ ...form, price: parseFloat(form.price) || 0 });
      navigation.goBack();
    } catch { Alert.alert("Error", "Failed to save lab request."); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>New Lab Request</Text>
      <Text style={styles.label}>Patient *</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        {patients.map((p) => (
          <TouchableOpacity key={p._id} style={[styles.chip, form.patient === p._id && styles.chipActive]} onPress={() => set("patient")(p._id)}>
            <Text style={[styles.chipText, form.patient === p._id && styles.chipTextActive]}>{p.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={styles.label}>Type * (e.g. Blood Test, X-Ray)</Text>
      <TextInput style={styles.input} value={form.type} onChangeText={set("type")} placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Test Type</Text>
      <TextInput style={styles.input} value={form.testType} onChangeText={set("testType")} placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Lab Name</Text>
      <TextInput style={styles.input} value={form.labName} onChangeText={set("labName")} placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Price (Rs.)</Text>
      <TextInput style={styles.input} value={form.price} onChangeText={set("price")} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Notes</Text>
      <TextInput style={[styles.input, styles.textArea]} value={form.notes} onChangeText={set("notes")} multiline placeholderTextColor={COLORS.textLight} />
      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>Create Lab Request</Text>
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
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 15, alignItems: "center", marginBottom: 32 },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 }
});
