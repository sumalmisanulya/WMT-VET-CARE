import { useEffect, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import { COLORS } from "../../theme/colors";

const Field = ({ label, value, onChangeText, placeholder, keyboardType, multiline }) => (
  <View style={styles.field}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={[styles.input, multiline && styles.textArea]}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder || label}
      keyboardType={keyboardType || "default"}
      multiline={multiline}
      placeholderTextColor={COLORS.textLight}
    />
  </View>
);

export default function PatientFormScreen({ route, navigation }) {
  const existing = route.params?.patient;
  const [form, setForm] = useState({
    name: "", species: "", breed: "", bloodGroup: "",
    ownerName: "", ownerPhone: "", ownerAddress: "", notes: "",
    gender: "unknown", petId: ""
  });

  useEffect(() => {
    if (existing) {
      setForm({
        name: existing.name || "",
        species: existing.species || "",
        breed: existing.breed || "",
        bloodGroup: existing.bloodGroup || "",
        ownerName: existing.ownerName || "",
        ownerPhone: existing.ownerPhone || "",
        ownerAddress: existing.ownerAddress || "",
        notes: existing.notes || "",
        gender: existing.gender || "unknown",
        petId: existing.petId || ""
      });
    }
  }, [existing]);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async () => {
    if (!form.name || !form.species || !form.ownerName) {
      Alert.alert("Validation", "Pet name, species and owner name are required.");
      return;
    }
    try {
      if (existing) {
        await api.updatePatient(existing._id, form);
      } else {
        await api.createPatient(form);
      }
      navigation.goBack();
    } catch {
      Alert.alert("Error", "Failed to save patient.");
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.heading}>{existing ? "Edit Patient" : "Add Patient"}</Text>
        <Field label="Pet ID / Barcode" value={form.petId} onChangeText={set("petId")} />
        <Field label="Pet Name *" value={form.name} onChangeText={set("name")} />
        <Field label="Species *" value={form.species} onChangeText={set("species")} placeholder="e.g. Dog, Cat, Bird" />
        <Field label="Breed" value={form.breed} onChangeText={set("breed")} />
        <Field label="Blood Group" value={form.bloodGroup} onChangeText={set("bloodGroup")} />
        <View style={styles.field}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.radioRow}>
            {["male", "female", "unknown"].map((g) => (
              <TouchableOpacity key={g} style={[styles.radio, form.gender === g && styles.radioActive]} onPress={() => set("gender")(g)}>
                <Text style={[styles.radioText, form.gender === g && styles.radioTextActive]}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <Field label="Owner Name *" value={form.ownerName} onChangeText={set("ownerName")} />
        <Field label="Owner Phone" value={form.ownerPhone} onChangeText={set("ownerPhone")} keyboardType="phone-pad" />
        <Field label="Owner Address" value={form.ownerAddress} onChangeText={set("ownerAddress")} />
        <Field label="Notes" value={form.notes} onChangeText={set("notes")} multiline />
        <TouchableOpacity style={styles.saveBtn} onPress={save}>
          <Text style={styles.saveBtnText}>{existing ? "Update Patient" : "Add Patient"}</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 16, color: COLORS.text },
  field: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted, marginBottom: 5 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 11, fontSize: 14, color: COLORS.text },
  textArea: { minHeight: 70, textAlignVertical: "top" },
  radioRow: { flexDirection: "row", gap: 8 },
  radio: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8 },
  radioActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  radioText: { color: COLORS.textMuted, fontSize: 13 },
  radioTextActive: { color: COLORS.white, fontWeight: "700" },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 15, alignItems: "center", marginTop: 8, marginBottom: 32 },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 }
});
