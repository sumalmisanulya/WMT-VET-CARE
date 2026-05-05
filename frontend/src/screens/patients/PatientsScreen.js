import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { api } from "../../api/services";
import Card from "../../components/Card";
import { COLORS } from "../../theme/colors";

export default function PatientsScreen({ navigation }) {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await api.getPatients(search);
      setPatients(res.data);
    } catch {
      Alert.alert("Error", "Failed to load patients.");
    }
  }, [search]);

  useEffect(() => { load(); }, [load]);
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const onDelete = (id) => {
    Alert.alert("Delete Patient", "Are you sure you want to delete this patient record?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: async () => { await api.deletePatient(id); load(); } }
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={COLORS.textLight} style={styles.searchIcon} />
          <TextInput 
            style={styles.search} 
            placeholder="Search patients..." 
            value={search} 
            onChangeText={setSearch} 
            placeholderTextColor={COLORS.textLight} 
          />
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("PatientForm", {})}>
          <Ionicons name="add" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={patients}
        keyExtractor={(item) => item._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={COLORS.primary} />}
        renderItem={({ item }) => (
          <Card style={styles.patientCard}>
            <TouchableOpacity 
              style={styles.cardContent}
              onPress={() => navigation.navigate("PatientDetail", { id: item._id })}
            >
              <View style={styles.avatarContainer}>
                <MaterialCommunityIcons 
                  name={item.species?.toLowerCase() === "cat" ? "cat" : "dog"} 
                  size={24} 
                  color={COLORS.primary} 
                />
              </View>
              
              <View style={styles.infoContainer}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.details}>
                  {item.species} • {item.breed || "Mixed"} • {item.gender}
                </Text>
                <View style={styles.ownerRow}>
                  <Ionicons name="person-outline" size={14} color={COLORS.textLight} />
                  <Text style={styles.ownerText}>{item.ownerName}</Text>
                </View>
              </View>

              <View style={styles.actions}>
                <TouchableOpacity 
                  style={styles.actionIcon} 
                  onPress={() => navigation.navigate("PatientForm", { patient: item })}
                >
                  <Ionicons name="create-outline" size={20} color={COLORS.warning} />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionIcon} 
                  onPress={() => onDelete(item._id)}
                >
                  <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </Card>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={48} color={COLORS.textLight} />
            <Text style={styles.empty}>No patients found matching your search.</Text>
          </View>
        }
        contentContainerStyle={{ padding: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: "row", 
    padding: 20, 
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.background,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginRight: 12,
    height: 46
  },
  searchIcon: { marginRight: 8 },
  search: { flex: 1, fontSize: 14, color: COLORS.text, fontWeight: "500" },
  addBtn: { 
    backgroundColor: COLORS.primary, 
    width: 46, 
    height: 46, 
    borderRadius: 12, 
    justifyContent: "center", 
    alignItems: "center",
    elevation: 2
  },
  patientCard: { padding: 0, overflow: "hidden" },
  cardContent: { flexDirection: "row", alignItems: "center", padding: 16 },
  avatarContainer: { 
    width: 50, 
    height: 50, 
    borderRadius: 15, 
    backgroundColor: COLORS.primaryLight, 
    justifyContent: "center", 
    alignItems: "center",
    marginRight: 16
  },
  infoContainer: { flex: 1 },
  name: { fontSize: 17, fontWeight: "bold", color: COLORS.text },
  details: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  ownerRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  ownerText: { fontSize: 12, color: COLORS.textLight, marginLeft: 4 },
  actions: { flexDirection: "row", gap: 12 },
  actionIcon: { padding: 4 },
  emptyContainer: { alignItems: "center", marginTop: 100 },
  empty: { textAlign: "center", marginTop: 16, color: COLORS.textMuted, fontSize: 15, paddingHorizontal: 40 }
});
