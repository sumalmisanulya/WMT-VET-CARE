import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import { COLORS } from "../../theme/colors";

const ROLE_COLOR = { admin: COLORS.danger, doctor: COLORS.info, staff: COLORS.secondary };

export default function UsersScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const load = useCallback(async () => { const r = await api.getUsers(); setUsers(r.data); }, []);
  useEffect(() => { load(); }, [load]);
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const del = (id) => Alert.alert("Delete", "Delete this user?", [
    { text: "Cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { await api.deleteUser(id); load(); } }
  ]);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("UserForm", {})}>
        <Text style={styles.addBtnText}>+ Add User</Text>
      </TouchableOpacity>
      <FlatList
        data={users}
        keyExtractor={(i) => i._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        renderItem={({ item }) => (
          <Card>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.fullName}</Text>
                <Text style={styles.email}>{item.email}</Text>
                <View style={[styles.roleBadge, { backgroundColor: (ROLE_COLOR[item.role] || COLORS.textMuted) + "22" }]}>
                  <Text style={[styles.roleText, { color: ROLE_COLOR[item.role] || COLORS.textMuted }]}>{item.role?.toUpperCase()}</Text>
                </View>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate("UserForm", { user: item })}>
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => del(item._id)}><Text style={styles.del}>Del</Text></TouchableOpacity>
              </View>
            </View>
          </Card>
        )}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No users found.</Text>}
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
  email: { color: COLORS.textMuted, fontSize: 13, marginTop: 2 },
  roleBadge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, alignSelf: "flex-start", marginTop: 4 },
  roleText: { fontSize: 11, fontWeight: "700" },
  actions: { gap: 6 },
  editBtn: { backgroundColor: COLORS.warning + "22", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  editText: { color: COLORS.warning, fontWeight: "700", fontSize: 12 },
  del: { color: COLORS.danger, fontWeight: "700", fontSize: 12 },
  empty: { textAlign: "center", padding: 40, color: COLORS.textMuted }
});
