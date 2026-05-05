import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import StatusBadge from "../../components/StatusBadge";
import { COLORS } from "../../theme/colors";

export default function SchedulesScreen({ navigation }) {
  const [schedules, setSchedules] = useState([]);
  const [filter, setFilter] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const res = await api.getSchedules(filter ? `?status=${filter}` : "");
    setSchedules(res.data);
  }, [filter]);

  useEffect(() => { load(); }, [load]);
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const complete = (id) => Alert.alert("Complete", "Mark schedule as completed?", [
    { text: "Cancel" },
    { text: "Yes", onPress: async () => { await api.completeSchedule(id); load(); } }
  ]);

  const del = (id) => Alert.alert("Delete", "Delete this schedule?", [
    { text: "Cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { await api.deleteSchedule(id); load(); } }
  ]);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.filters}>
          {["", "pending", "completed", "cancelled"].map((s) => (
            <TouchableOpacity key={s} style={[styles.chip, filter === s && styles.chipActive]} onPress={() => setFilter(s)}>
              <Text style={[styles.chipText, filter === s && styles.chipTextActive]}>{s || "All"}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("ScheduleForm", {})}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={schedules}
        keyExtractor={(i) => i._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        renderItem={({ item }) => (
          <Card>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.patient?.name}</Text>
                <Text style={styles.sub}>Treatment: {item.treatment?.name}</Text>
                <Text style={styles.sub}>Price: Rs. {item.treatment?.price}</Text>
                <Text style={styles.meta}>Date: {new Date(item.scheduleDate).toLocaleDateString()}</Text>
                {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
              </View>
              <View style={styles.actions}>
                <StatusBadge status={item.status} />
                {item.status === "pending" && (
                  <TouchableOpacity style={styles.completeBtn} onPress={() => complete(item._id)}>
                    <Text style={styles.completeBtnText}>Done</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate("ScheduleForm", { schedule: item })}>
                  <Text style={styles.editBtnText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => del(item._id)}><Text style={styles.del}>Del</Text></TouchableOpacity>
              </View>
            </View>
          </Card>
        )}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No schedules found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  topBar: { padding: 12 },
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 8 },
  chip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 12, color: COLORS.textMuted },
  chipTextActive: { color: COLORS.white, fontWeight: "700" },
  addBtn: { backgroundColor: COLORS.primary, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 9, alignSelf: "flex-start" },
  addBtnText: { color: COLORS.white, fontWeight: "700" },
  row: { flexDirection: "row" },
  name: { fontWeight: "700", fontSize: 15, color: COLORS.text },
  sub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  meta: { color: COLORS.textLight, fontSize: 12, marginTop: 2 },
  notes: { color: COLORS.text, fontStyle: "italic", fontSize: 13, marginTop: 4 },
  actions: { gap: 4, alignItems: "flex-end" },
  completeBtn: { backgroundColor: COLORS.secondary + "22", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  completeBtnText: { color: COLORS.secondary, fontWeight: "700", fontSize: 11 },
  editBtn: { backgroundColor: COLORS.warning + "22", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  editBtnText: { color: COLORS.warning, fontWeight: "700", fontSize: 12 },
  del: { color: COLORS.danger, fontWeight: "700", fontSize: 12 },
  empty: { textAlign: "center", padding: 40, color: COLORS.textMuted }
});
