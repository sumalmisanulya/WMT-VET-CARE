import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import StatusBadge from "../../components/StatusBadge";
import { COLORS } from "../../theme/colors";

export default function PatientDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [patient, setPatient] = useState(null);
  const [records, setRecords] = useState([]);
  const [conditions, setConditions] = useState([]);
  const [tab, setTab] = useState("info");
  const [recordType, setRecordType] = useState("");
  const [recordDesc, setRecordDesc] = useState("");
  const [condText, setCondText] = useState("");

  const load = useCallback(async () => {
    const [p, r, c] = await Promise.all([api.getPatient(id), api.getRecords(id), api.getConditions(id)]);
    setPatient(p.data);
    setRecords(r.data);
    setConditions(c.data);
  }, [id]);

  useEffect(() => { load(); }, [load]);

  const addRecord = async () => {
    if (!recordType) return Alert.alert("Validation", "Type is required.");
    await api.createRecord(id, { type: recordType, description: recordDesc });
    setRecordType(""); setRecordDesc("");
    load();
  };

  const deleteRecord = (rid) => Alert.alert("Delete", "Delete this record?", [
    { text: "Cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { await api.deleteRecord(id, rid); load(); } }
  ]);

  const addCondition = async () => {
    if (!condText) return Alert.alert("Validation", "Condition is required.");
    await api.createCondition(id, { condition: condText });
    setCondText(""); load();
  };

  if (!patient) return <View style={styles.loading}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.profileCard}>
        <Text style={styles.petName}>{patient.name}</Text>
        <Text style={styles.species}>{patient.species} {patient.breed ? `• ${patient.breed}` : ""} • {patient.gender}</Text>
        {patient.bloodGroup ? <Text style={styles.detail}>Blood Group: {patient.bloodGroup}</Text> : null}
        <Text style={styles.sectionTitle}>Owner</Text>
        <Text style={styles.detail}>{patient.ownerName}</Text>
        {patient.ownerPhone ? <Text style={styles.detail}>{patient.ownerPhone}</Text> : null}
        {patient.ownerAddress ? <Text style={styles.detail}>{patient.ownerAddress}</Text> : null}
        {patient.notes ? <Text style={styles.notes}>{patient.notes}</Text> : null}
        <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate("PatientForm", { patient })}>
          <Text style={styles.editBtnText}>Edit Patient</Text>
        </TouchableOpacity>
      </Card>

      <View style={styles.tabs}>
        {["info", "records", "conditions"].map((t) => (
          <TouchableOpacity key={t} style={[styles.tab, tab === t && styles.tabActive]} onPress={() => setTab(t)}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t.charAt(0).toUpperCase() + t.slice(1)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === "records" && (
        <View style={styles.tabContent}>
          <View style={styles.addRow}>
            <TextInput style={[styles.input, { flex: 1 }]} placeholder="Type (e.g. X-Ray)" value={recordType} onChangeText={setRecordType} placeholderTextColor={COLORS.textLight} />
            <TouchableOpacity style={styles.addBtn} onPress={addRecord}><Text style={styles.addBtnText}>Add</Text></TouchableOpacity>
          </View>
          <TextInput style={styles.input} placeholder="Description (optional)" value={recordDesc} onChangeText={setRecordDesc} placeholderTextColor={COLORS.textLight} />
          {records.map((r) => (
            <Card key={r._id}>
              <View style={styles.rowBetween}>
                <View>
                  <Text style={styles.recordType}>{r.type}</Text>
                  {r.description ? <Text style={styles.recordDesc}>{r.description}</Text> : null}
                  <Text style={styles.meta}>{new Date(r.createdAt).toLocaleDateString()}</Text>
                </View>
                <TouchableOpacity onPress={() => deleteRecord(r._id)}><Text style={styles.del}>✕</Text></TouchableOpacity>
              </View>
            </Card>
          ))}
        </View>
      )}

      {tab === "conditions" && (
        <View style={styles.tabContent}>
          <View style={styles.addRow}>
            <TextInput style={[styles.input, { flex: 1 }]} placeholder="Condition name" value={condText} onChangeText={setCondText} placeholderTextColor={COLORS.textLight} />
            <TouchableOpacity style={styles.addBtn} onPress={addCondition}><Text style={styles.addBtnText}>Add</Text></TouchableOpacity>
          </View>
          {conditions.map((c) => (
            <Card key={c._id}>
              <View style={styles.rowBetween}>
                <View>
                  <Text style={styles.recordType}>{c.condition}</Text>
                  <StatusBadge status={c.status} />
                </View>
              </View>
            </Card>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 12 },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },
  profileCard: { marginBottom: 8 },
  petName: { fontSize: 22, fontWeight: "800", color: COLORS.text },
  species: { color: COLORS.textMuted, marginTop: 2, fontSize: 14 },
  sectionTitle: { fontWeight: "700", marginTop: 12, color: COLORS.primary },
  detail: { color: COLORS.text, marginTop: 2 },
  notes: { color: COLORS.textMuted, fontStyle: "italic", marginTop: 6 },
  editBtn: { backgroundColor: COLORS.primary + "22", borderRadius: 8, padding: 9, alignItems: "center", marginTop: 12 },
  editBtnText: { color: COLORS.primary, fontWeight: "700" },
  tabs: { flexDirection: "row", marginBottom: 8 },
  tab: { flex: 1, padding: 10, alignItems: "center", borderBottomWidth: 2, borderBottomColor: COLORS.border },
  tabActive: { borderBottomColor: COLORS.primary },
  tabText: { color: COLORS.textMuted, fontWeight: "600" },
  tabTextActive: { color: COLORS.primary },
  tabContent: { paddingBottom: 24 },
  addRow: { flexDirection: "row", gap: 8, marginBottom: 8 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 10, marginBottom: 8, color: COLORS.text },
  addBtn: { backgroundColor: COLORS.primary, borderRadius: 8, paddingHorizontal: 14, justifyContent: "center" },
  addBtnText: { color: COLORS.white, fontWeight: "700" },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  recordType: { fontWeight: "700", color: COLORS.text },
  recordDesc: { color: COLORS.textMuted, fontSize: 13 },
  meta: { color: COLORS.textLight, fontSize: 11, marginTop: 4 },
  del: { color: COLORS.danger, fontWeight: "700", fontSize: 16 }
});
