import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import StatusBadge from "../../components/StatusBadge";
import { COLORS } from "../../theme/colors";

const STATUS_OPTIONS = ["pending", "in_progress", "completed", "cancelled"];

export default function LabScreen({ navigation }) {
  const [labs, setLabs] = useState([]);
  const [filter, setFilter] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const res = await api.getLabs(filter);
    setLabs(res.data);
  }, [filter]);

  useEffect(() => { load(); }, [load]);
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const changeStatus = (id) => {
    Alert.alert("Update Status", "Select new status", STATUS_OPTIONS.map((s) => ({
      text: s.replace("_", " "),
      onPress: async () => { await api.updateLabStatus(id, s); load(); }
    })));
  };

  const del = (id) => Alert.alert("Delete", "Delete this lab request?", [
    { text: "Cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { await api.deleteLab(id); load(); } }
  ]);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.filters}>
          {["", ...STATUS_OPTIONS].map((s) => (
            <TouchableOpacity key={s} style={[styles.chip, filter === s && styles.chipActive]} onPress={() => setFilter(s)}>
              <Text style={[styles.chipText, filter === s && styles.chipTextActive]}>{s ? s.replace("_", " ") : "All"}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("LabForm", {})}>
          <Text style={styles.addBtnText}>+ New</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={labs}
        keyExtractor={(i) => i._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        renderItem={({ item }) => (
          <Card>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.patient?.name}</Text>
                <Text style={styles.sub}>{item.type} {item.testType ? `• ${item.testType}` : ""}</Text>
                {item.labName ? <Text style={styles.sub}>Lab: {item.labName}</Text> : null}
                <Text style={styles.sub}>Price: Rs. {item.price}</Text>
                {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
              </View>
              <View style={styles.actions}>
                <StatusBadge status={item.status} />
                <TouchableOpacity style={styles.statusBtn} onPress={() => changeStatus(item._id)}>
                  <Text style={styles.statusBtnText}>Status</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => del(item._id)}><Text style={styles.del}>Del</Text></TouchableOpacity>
              </View>
            </View>
          </Card>
        )}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No lab requests found.</Text>}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  topBar: { padding: 12 },
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 8 },
  chip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 11, color: COLORS.textMuted },
  chipTextActive: { color: COLORS.white, fontWeight: "700" },
  addBtn: { backgroundColor: COLORS.primary, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 9, alignSelf: "flex-start" },
  addBtnText: { color: COLORS.white, fontWeight: "700" },
  row: { flexDirection: "row" },
  name: { fontWeight: "700", fontSize: 15, color: COLORS.text },
  sub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  notes: { color: COLORS.text, fontStyle: "italic", fontSize: 13, marginTop: 4 },
  actions: { gap: 4, alignItems: "flex-end" },
  statusBtn: { backgroundColor: COLORS.info + "22", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, marginTop: 4 },
  statusBtnText: { color: COLORS.info, fontWeight: "700", fontSize: 11 },
  del: { color: COLORS.danger, fontWeight: "700", fontSize: 12 },
  empty: { textAlign: "center", padding: 40, color: COLORS.textMuted }
});
