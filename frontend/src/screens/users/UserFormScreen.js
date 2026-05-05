import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import { COLORS } from "../../theme/colors";

export default function UserFormScreen({ route, navigation }) {
  const existing = route.params?.user;
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("staff");

  useEffect(() => {
    if (existing) { setFullName(existing.fullName); setEmail(existing.email); setRole(existing.role); }
  }, [existing]);

  const save = async () => {
    if (!fullName || !email) { Alert.alert("Validation", "Full name and email are required."); return; }
    if (!existing && !password) { Alert.alert("Validation", "Password is required for new user."); return; }
    try {
      const data = { fullName, email, role };
      if (password) data.password = password;
      if (existing) { await api.updateUser(existing._id, data); }
      else { await api.createUser(data); }
      navigation.goBack();
    } catch { Alert.alert("Error", "Failed to save user."); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>{existing ? "Edit" : "Add"} User</Text>
      <Text style={styles.label}>Full Name *</Text>
      <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Email *</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>{existing ? "New Password (leave blank to keep)" : "Password *"}</Text>
      <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry placeholderTextColor={COLORS.textLight} />
      <Text style={styles.label}>Role</Text>
      <View style={styles.radioRow}>
        {["admin", "doctor", "staff"].map((r) => (
          <TouchableOpacity key={r} style={[styles.radio, role === r && styles.radioActive]} onPress={() => setRole(r)}>
            <Text style={[styles.radioText, role === r && styles.radioTextActive]}>{r}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>{existing ? "Update" : "Add"} User</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 16, color: COLORS.text },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted, marginBottom: 5 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 11, marginBottom: 14, fontSize: 14, color: COLORS.text },
  radioRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  radio: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 9 },
  radioActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  radioText: { color: COLORS.textMuted, fontWeight: "600" },
  radioTextActive: { color: COLORS.white, fontWeight: "700" },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 15, alignItems: "center", marginBottom: 32 },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 }
});
