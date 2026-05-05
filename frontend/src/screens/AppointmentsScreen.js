import { useCallback, useEffect, useState } from "react";
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import client from "../api/client";

export default function AppointmentsScreen() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [patientId, setPatientId] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [dateTime, setDateTime] = useState("");

  const loadData = useCallback(async () => {
    const [aRes, pRes] = await Promise.all([client.get("/appointments"), client.get("/patients")]);
    setAppointments(aRes.data);
    setPatients(pRes.data);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const createAppointment = async () => {
    if (!patientId || !doctorName || !dateTime) {
      Alert.alert("Missing data", "Patient ID, doctor name and date time are required.");
      return;
    }
    await client.post("/appointments", {
      patient: patientId,
      doctorName,
      dateTime: new Date(dateTime).toISOString()
    });
    setPatientId("");
    setDoctorName("");
    setDateTime("");
    await loadData();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create Appointment</Text>
      <TextInput
        style={styles.input}
        placeholder="Patient ID (copy from list below)"
        value={patientId}
        onChangeText={setPatientId}
      />
      <TextInput style={styles.input} placeholder="Doctor Name" value={doctorName} onChangeText={setDoctorName} />
      <TextInput
        style={styles.input}
        placeholder="Date Time (e.g. 2026-05-10 14:00)"
        value={dateTime}
        onChangeText={setDateTime}
      />
      <Button title="Save Appointment" onPress={createAppointment} />

      <Text style={styles.heading}>Patients (IDs)</Text>
      <FlatList
        data={patients}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <Text style={styles.small}>{item.petName}: {item._id}</Text>
        )}
      />

      <Text style={styles.heading}>Appointments</Text>
      <FlatList
        data={appointments}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.bold}>{item.patient?.petName || "Unknown Pet"}</Text>
            <Text>Doctor: {item.doctorName}</Text>
            <Text>Status: {item.status}</Text>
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
  bold: { fontWeight: "700" },
  small: { fontSize: 12, marginBottom: 4 }
});
