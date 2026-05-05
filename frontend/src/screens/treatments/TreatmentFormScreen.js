import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";
import { api } from "../../api/services";
import { COLORS } from "../../theme/colors";

export default function TreatmentFormScreen({ route, navigation }) {
  const existing = route.params?.treatment;
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (existing) { setName(existing.name); setPrice(String(existing.price)); setDescription(existing.description || ""); }
  }, [existing]);

  const save = async () => {
    if (!name || !price) { Alert.alert("Validation", "Name and price are required."); return; }
    try {
      const data = { name, price: parseFloat(price), description };
      if (existing) { await api.updateTreatment(existing._id, data); }
      else { await api.createTreatment(data); }
      navigation.goBack();
    } catch { Alert.alert("Error", "Failed to save."); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>{existing ? "Edit" : "Add"} Treatment</Text>
      <Text style={styles.label}>Name *</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Price (Rs.) *</Text>
      <TextInput style={styles.input} value={price} onChangeText={setPrice} keyboardType="numeric" placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Description</Text>
      <TextInput style={[styles.input, styles.textArea]} value={description} onChangeText={setDescription} multiline placeholderTextColor={COLORS.textLight} />
      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>{existing ? "Update" : "Add"} Treatment</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 16, color: COLORS.text },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted, marginBottom: 5 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 11, marginBottom: 14, fontSize: 14, color: COLORS.text },
  textArea: { minHeight: 80, textAlignVertical: "top" },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 15, alignItems: "center", marginBottom: 32 },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 }
});
