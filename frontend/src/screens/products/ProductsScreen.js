import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import { COLORS } from "../../theme/colors";

export default function ProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => { const r = await api.getProducts(search); setProducts(r.data); }, [search]);
  useEffect(() => { load(); }, [load]);
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const del = (id) => Alert.alert("Delete", "Delete this product?", [
    { text: "Cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { await api.deleteProduct(id); load(); } }
  ]);

  const adjustStock = (item) => {
    Alert.prompt("Adjust Stock", `Current: ${item.stockQuantity}\nEnter new quantity:`, async (val) => {
      if (val !== null && val !== "") {
        await api.updateStock(item._id, { quantity: parseInt(val), operation: "set" });
        load();
      }
    }, "plain-text", String(item.stockQuantity), "numeric");
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TextInput style={styles.search} placeholder="Search products..." value={search} onChangeText={setSearch} placeholderTextColor={COLORS.textLight} />
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("ProductForm", {})}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={products}
        keyExtractor={(i) => i._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        renderItem={({ item }) => (
          <Card>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                {item.sku ? <Text style={styles.sku}>SKU: {item.sku}</Text> : null}
                <Text style={styles.sub}>Category: {item.category?.name || "—"}</Text>
                <Text style={styles.sub}>Supplier: {item.supplier?.name || "—"}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.selling}>Rs. {item.sellingPrice}</Text>
                  <Text style={[styles.stock, item.stockQuantity <= item.reorderLevel && styles.lowStock]}>
                    Stock: {item.stockQuantity} {item.stockQuantity <= item.reorderLevel ? "⚠️" : ""}
                  </Text>
                </View>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate("ProductForm", { product: item })}>
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.stockBtn} onPress={() => adjustStock(item)}>
                  <Text style={styles.stockText}>Stock</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => del(item._id)}><Text style={styles.del}>Del</Text></TouchableOpacity>
              </View>
            </View>
          </Card>
        )}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No products found.</Text>}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  topBar: { flexDirection: "row", padding: 12, gap: 8 },
  search: { flex: 1, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 10, fontSize: 14, color: COLORS.text },
  addBtn: { backgroundColor: COLORS.primary, borderRadius: 8, paddingHorizontal: 16, justifyContent: "center" },
  addBtnText: { color: COLORS.white, fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center" },
  name: { fontWeight: "700", fontSize: 15, color: COLORS.text },
  sku: { color: COLORS.textLight, fontSize: 11 },
  sub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  priceRow: { flexDirection: "row", gap: 10, marginTop: 4 },
  selling: { color: COLORS.secondary, fontWeight: "700" },
  stock: { color: COLORS.text, fontSize: 12 },
  lowStock: { color: COLORS.danger, fontWeight: "700" },
  actions: { gap: 4, alignItems: "flex-end" },
  editBtn: { backgroundColor: COLORS.warning + "22", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  editText: { color: COLORS.warning, fontWeight: "700", fontSize: 12 },
  stockBtn: { backgroundColor: COLORS.info + "22", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  stockText: { color: COLORS.info, fontWeight: "700", fontSize: 12 },
  del: { color: COLORS.danger, fontWeight: "700", fontSize: 12 },
  empty: { textAlign: "center", padding: 40, color: COLORS.textMuted }
});
