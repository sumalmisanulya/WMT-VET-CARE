import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import { COLORS } from "../../theme/colors";

export default function ScheduleFormScreen({ route, navigation }) {
  const existing = route.params?.schedule;
  const [patients, setPatients] = useState([]);
  const [treatments, setTreatments] = useState([]);
  const [form, setForm] = useState({ patient: "", treatment: "", scheduleDate: "", reminderDate: "", notes: "", status: "pending" });

  useEffect(() => {
    Promise.all([api.getPatients(), api.getTreatments()]).then(([p, t]) => { setPatients(p.data); setTreatments(t.data); });
    if (existing) {
      setForm({
        patient: existing.patient?._id || existing.patient || "",
        treatment: existing.treatment?._id || existing.treatment || "",
        scheduleDate: existing.scheduleDate ? new Date(existing.scheduleDate).toISOString().split("T")[0] : "",
        reminderDate: existing.reminderDate ? new Date(existing.reminderDate).toISOString().split("T")[0] : "",
        notes: existing.notes || "",
        status: existing.status || "pending"
      });
    }
  }, [existing]);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async () => {
    if (!form.patient || !form.treatment || !form.scheduleDate) {
      Alert.alert("Validation", "Patient, treatment and date are required."); return;
    }
    try {
      if (existing) { await api.updateSchedule(existing._id, form); }
      else { await api.createSchedule(form); }
      navigation.goBack();
    } catch { Alert.alert("Error", "Failed to save schedule."); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>{existing ? "Edit" : "New"} Schedule</Text>
      <Text style={styles.label}>Patient *</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        {patients.map((p) => (
          <TouchableOpacity key={p._id} style={[styles.chip, form.patient === p._id && styles.chipActive]} onPress={() => set("patient")(p._id)}>
            <Text style={[styles.chipText, form.patient === p._id && styles.chipTextActive]}>{p.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={styles.label}>Treatment *</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        {treatments.map((t) => (
          <TouchableOpacity key={t._id} style={[styles.chip, form.treatment === t._id && styles.chipActive]} onPress={() => set("treatment")(t._id)}>
            <Text style={[styles.chipText, form.treatment === t._id && styles.chipTextActive]}>{t.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={styles.label}>Schedule Date * (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={form.scheduleDate} onChangeText={set("scheduleDate")} placeholder="2026-05-10" placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Reminder Date (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={form.reminderDate} onChangeText={set("reminderDate")} placeholder="2026-05-08" placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Notes</Text>
      <TextInput style={[styles.input, styles.textArea]} value={form.notes} onChangeText={set("notes")} multiline placeholderTextColor={COLORS.textLight} />
      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>{existing ? "Update" : "Create"} Schedule</Text>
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
  chip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 8 },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.textMuted, fontSize: 13 },
  chipTextActive: { color: COLORS.white, fontWeight: "700" },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 15, alignItems: "center", marginBottom: 32 },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 }
});
