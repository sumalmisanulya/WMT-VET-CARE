import { StyleSheet, Text, View } from "react-native";
import { statusColor } from "../theme/colors";

export default function StatusBadge({ status }) {
  const color = statusColor(status);
  return (
    <View style={[styles.badge, { backgroundColor: color + "22", borderColor: color }]}>
      <Text style={[styles.text, { color }]}>{status?.replace("_", " ").toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: "flex-start"
  },
  text: { fontSize: 11, fontWeight: "700", letterSpacing: 0.5 }
});
