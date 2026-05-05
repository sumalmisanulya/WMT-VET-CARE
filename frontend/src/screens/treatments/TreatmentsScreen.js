import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import { COLORS } from "../../theme/colors";

export default function TreatmentsScreen({ navigation }) {
  const [treatments, setTreatments] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const load = useCallback(async () => { const r = await api.getTreatments(); setTreatments(r.data); }, []);
  useEffect(() => { load(); }, [load]);
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };
  const del = (id) => Alert.alert("Delete", "Delete this treatment?", [
    { text: "Cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { await api.deleteTreatment(id); load(); } }
  ]);
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("TreatmentForm", {})}>
        <Text style={styles.addBtnText}>+ Add Treatment</Text>
      </TouchableOpacity>
      <FlatList
        data={treatments}
        keyExtractor={(i) => i._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        renderItem={({ item }) => (
          <Card>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>Rs. {item.price?.toFixed(2)}</Text>
                {item.description ? <Text style={styles.desc}>{item.description}</Text> : null}
              </View>
              <View style={styles.actions}>
                <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate("TreatmentForm", { treatment: item })}>
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => del(item._id)}><Text style={styles.del}>Del</Text></TouchableOpacity>
              </View>
            </View>
          </Card>
        )}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No treatments found.</Text>}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  addBtn: { backgroundColor: COLORS.primary, margin: 12, borderRadius: 8, padding: 12, alignItems: "center" },
  addBtnText: { color: COLORS.white, fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center" },
  name: { fontWeight: "700", fontSize: 15, color: COLORS.text },
  price: { color: COLORS.secondary, fontWeight: "700", marginTop: 2 },
  desc: { color: COLORS.textMuted, fontSize: 13, marginTop: 2 },
  actions: { gap: 6 },
  editBtn: { backgroundColor: COLORS.warning + "22", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  editText: { color: COLORS.warning, fontWeight: "700", fontSize: 12 },
  del: { color: COLORS.danger, fontWeight: "700", fontSize: 12 },
  empty: { textAlign: "center", padding: 40, color: COLORS.textMuted }
});
