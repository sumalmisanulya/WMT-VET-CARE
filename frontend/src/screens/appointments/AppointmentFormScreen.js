import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import { COLORS } from "../../theme/colors";

export default function AppointmentFormScreen({ route, navigation }) {
  const existing = route.params?.appointment;
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ patient: "", appointmentDate: "", appointmentTime: "", queueNumber: "", concern: "", status: "pending" });

  useEffect(() => {
    api.getPatients().then((r) => setPatients(r.data));
    if (existing) {
      setForm({
        patient: existing.patient?._id || existing.patient || "",
        appointmentDate: existing.appointmentDate ? new Date(existing.appointmentDate).toISOString().split("T")[0] : "",
        appointmentTime: existing.appointmentTime || "",
        queueNumber: String(existing.queueNumber || ""),
        concern: existing.concern || "",
        status: existing.status || "pending"
      });
    }
  }, [existing]);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async () => {
    if (!form.patient || !form.appointmentDate) {
      Alert.alert("Validation", "Patient and date are required.");
      return;
    }
    try {
      const data = { ...form, queueNumber: Number(form.queueNumber) || 0 };
      if (existing) { await api.updateAppointment(existing._id, data); }
      else { await api.createAppointment(data); }
      navigation.goBack();
    } catch {
      Alert.alert("Error", "Failed to save appointment.");
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>{existing ? "Edit Appointment" : "New Appointment"}</Text>
      <Text style={styles.label}>Patient *</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        {patients.map((p) => (
          <TouchableOpacity key={p._id} style={[styles.patientChip, form.patient === p._id && styles.patientChipActive]} onPress={() => set("patient")(p._id)}>
            <Text style={[styles.patientChipText, form.patient === p._id && styles.patientChipTextActive]}>{p.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={styles.label}>Date * (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={form.appointmentDate} onChangeText={set("appointmentDate")} placeholder="2026-05-01" placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Time</Text>
      <TextInput style={styles.input} value={form.appointmentTime} onChangeText={set("appointmentTime")} placeholder="09:00 AM" placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Queue Number</Text>
      <TextInput style={styles.input} value={form.queueNumber} onChangeText={set("queueNumber")} keyboardType="numeric" placeholder="0" placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Concern / Reason</Text>
      <TextInput style={[styles.input, styles.textArea]} value={form.concern} onChangeText={set("concern")} multiline placeholder="Describe the concern..." placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Status</Text>
      <View style={styles.radioRow}>
        {["pending", "completed", "cancelled"].map((s) => (
          <TouchableOpacity key={s} style={[styles.radio, form.status === s && styles.radioActive]} onPress={() => set("status")(s)}>
            <Text style={[styles.radioText, form.status === s && styles.radioTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>{existing ? "Update" : "Create"} Appointment</Text>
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
  patientChip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 8 },
  patientChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  patientChipText: { color: COLORS.textMuted, fontSize: 13 },
  patientChipTextActive: { color: COLORS.white, fontWeight: "700" },
  radioRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  radio: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8 },
  radioActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  radioText: { color: COLORS.textMuted },
  radioTextActive: { color: COLORS.white, fontWeight: "700" },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 15, alignItems: "center", marginBottom: 32 },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 }
});
