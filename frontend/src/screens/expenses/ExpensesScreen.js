import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import { COLORS } from "../../theme/colors";

export default function ExpensesScreen({ navigation }) {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tab, setTab] = useState("expenses");
  const [newCat, setNewCat] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const [e, c] = await Promise.all([api.getExpenses(), api.getExpenseCategories()]);
    setExpenses(e.data); setCategories(c.data);
  }, []);
  useEffect(() => { load(); }, [load]);
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const del = (id) => Alert.alert("Delete", "Delete this expense?", [
    { text: "Cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { await api.deleteExpense(id); load(); } }
  ]);

  const delCat = (id) => Alert.alert("Delete", "Delete this category?", [
    { text: "Cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { await api.deleteExpenseCategory(id); load(); } }
  ]);

  const addCat = async () => {
    if (!newCat) return;
    await api.createExpenseCategory({ name: newCat });
    setNewCat(""); load();
  };

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {["expenses", "categories"].map((t) => (
          <TouchableOpacity key={t} style={[styles.tab, tab === t && styles.tabActive]} onPress={() => setTab(t)}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t.charAt(0).toUpperCase() + t.slice(1)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === "expenses" && (
        <>
          <View style={styles.headerRow}>
            <Text style={styles.total}>Total: Rs. {total.toFixed(2)}</Text>
            <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("ExpenseForm", { categories })}>
              <Text style={styles.addBtnText}>+ Add</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={expenses}
            keyExtractor={(i) => i._id}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
            renderItem={({ item }) => (
              <Card>
                <View style={styles.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.amount}>Rs. {item.amount?.toFixed(2)}</Text>
                    <Text style={styles.category}>{item.category?.name || "Uncategorized"}</Text>
                    <Text style={styles.sub}>{new Date(item.date).toLocaleDateString()} • {item.paymentMethod}</Text>
                    {item.referenceNo ? <Text style={styles.ref}>Ref: {item.referenceNo}</Text> : null}
                    {item.description ? <Text style={styles.desc}>{item.description}</Text> : null}
                  </View>
                  <TouchableOpacity onPress={() => del(item._id)}><Text style={styles.del}>Del</Text></TouchableOpacity>
                </View>
              </Card>
            )}
            contentContainerStyle={{ padding: 12 }}
            ListEmptyComponent={<Text style={styles.empty}>No expenses found.</Text>}
          />
        </>
      )}

      {tab === "categories" && (
        <ScrollView contentContainerStyle={{ padding: 12 }} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}>
          <View style={styles.addCatRow}>
            <TextInput style={[styles.input, { flex: 1 }]} placeholder="Category name" value={newCat} onChangeText={setNewCat} placeholderTextColor={COLORS.textLight} />
            <TouchableOpacity style={styles.addBtn} onPress={addCat}><Text style={styles.addBtnText}>Add</Text></TouchableOpacity>
          </View>
          {categories.map((c) => (
            <Card key={c._id}>
              <View style={styles.row}>
                <Text style={styles.catName}>{c.name}</Text>
                <TouchableOpacity onPress={() => delCat(c._id)}><Text style={styles.del}>Del</Text></TouchableOpacity>
              </View>
            </Card>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  tabs: { flexDirection: "row" },
  tab: { flex: 1, padding: 12, alignItems: "center", borderBottomWidth: 2, borderBottomColor: COLORS.border },
  tabActive: { borderBottomColor: COLORS.primary },
  tabText: { color: COLORS.textMuted, fontWeight: "600" },
  tabTextActive: { color: COLORS.primary, fontWeight: "700" },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 12, paddingTop: 10 },
  total: { fontSize: 16, fontWeight: "700", color: COLORS.secondary },
  addBtn: { backgroundColor: COLORS.primary, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 9 },
  addBtnText: { color: COLORS.white, fontWeight: "700" },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  amount: { fontSize: 16, fontWeight: "800", color: COLORS.danger },
  category: { color: COLORS.textMuted, fontSize: 13, marginTop: 2 },
  sub: { color: COLORS.textLight, fontSize: 12, marginTop: 2 },
  ref: { color: COLORS.textLight, fontSize: 11 },
  desc: { color: COLORS.text, fontStyle: "italic", fontSize: 13, marginTop: 4 },
  del: { color: COLORS.danger, fontWeight: "700", fontSize: 12 },
  addCatRow: { flexDirection: "row", gap: 8, marginBottom: 12 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 10, color: COLORS.text },
  catName: { fontWeight: "600", color: COLORS.text, fontSize: 15 },
  empty: { textAlign: "center", padding: 40, color: COLORS.textMuted }
});
