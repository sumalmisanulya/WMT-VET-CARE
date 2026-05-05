import { useCallback, useEffect, useState } from "react";
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import client from "../api/client";

export default function PatientsScreen() {
  const [patients, setPatients] = useState([]);
  const [petName, setPetName] = useState("");
  const [species, setSpecies] = useState("");
  const [ownerName, setOwnerName] = useState("");

  const loadPatients = useCallback(async () => {
    const response = await client.get("/patients");
    setPatients(response.data);
  }, []);

  useEffect(() => {
    loadPatients();
  }, [loadPatients]);

  const addPatient = async () => {
    if (!petName || !species || !ownerName) {
      Alert.alert("Missing data", "Pet name, species and owner are required.");
      return;
    }
    await client.post("/patients", { petName, species, ownerName });
    setPetName("");
    setSpecies("");
    setOwnerName("");
    await loadPatients();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add Patient</Text>
      <TextInput style={styles.input} placeholder="Pet Name" value={petName} onChangeText={setPetName} />
      <TextInput style={styles.input} placeholder="Species" value={species} onChangeText={setSpecies} />
      <TextInput style={styles.input} placeholder="Owner Name" value={ownerName} onChangeText={setOwnerName} />
      <Button title="Save Patient" onPress={addPatient} />

      <Text style={styles.heading}>Patient List</Text>
      <FlatList
        data={patients}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.pet}>{item.petName}</Text>
            <Text>{item.species} - Owner: {item.ownerName}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 18, fontWeight: "700", marginVertical: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 8 },
  card: { padding: 10, borderWidth: 1, borderColor: "#ddd", borderRadius: 8, marginBottom: 8 },
  pet: { fontWeight: "700" }
});
