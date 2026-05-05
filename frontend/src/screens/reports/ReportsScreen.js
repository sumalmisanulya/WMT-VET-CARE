import { useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../../api/services";
import Card from "../../components/Card";
import { COLORS } from "../../theme/colors";

const today = new Date().toISOString().split("T")[0];
const firstOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split("T")[0];

export default function ReportsScreen() {
  const [reportType, setReportType] = useState("financial");
  const [from, setFrom] = useState(firstOfMonth);
  const [to, setTo] = useState(today);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    setResult(null);
    try {
      let res;
      switch (reportType) {
        case "financial": res = await api.financialReport(from, to); break;
        case "stock": res = await api.stockReport(); break;
        case "treatments": res = await api.treatmentReport(from, to); break;
        case "doctors": res = await api.doctorReport(from, to); break;
        case "profit-loss": res = await api.profitLossReport(from, to); break;
        case "purchases": res = await api.purchasesReport(from, to); break;
        case "trending": res = await api.trendingReport(); break;
      }
      setResult(res.data);
    } catch {
      setResult({ error: "Failed to generate report." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>Reports</Text>

      <Text style={styles.label}>Report Type</Text>
      <View style={styles.types}>
        {[["financial", "Financial"], ["stock", "Stock"], ["treatments", "Treatments"],
          ["doctors", "Doctors"], ["profit-loss", "Profit/Loss"], ["purchases", "Purchases"], ["trending", "Trending"]].map(([key, label]) => (
          <TouchableOpacity key={key} style={[styles.chip, reportType === key && styles.chipActive]} onPress={() => { setReportType(key); setResult(null); }}>
            <Text style={[styles.chipText, reportType === key && styles.chipTextActive]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {!["stock", "trending"].includes(reportType) && (
        <View style={styles.dateRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>From</Text>
            <TextInput style={styles.input} value={from} onChangeText={setFrom} placeholderTextColor={COLORS.textLight} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>To</Text>
            <TextInput style={styles.input} value={to} onChangeText={setTo} placeholderTextColor={COLORS.textLight} />
          </View>
        </View>
      )}

      <TouchableOpacity style={styles.genBtn} onPress={generate}>
        <Text style={styles.genBtnText}>{loading ? "Generating..." : "Generate Report"}</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />}

      {result && !result.error && (
        <View style={{ marginTop: 16 }}>
          {reportType === "financial" && (
            <>
              <Card><Text style={styles.statLabel}>Total Revenue</Text><Text style={styles.statValue}>Rs. {result.totalRevenue?.toFixed(2)}</Text></Card>
              <Card><Text style={styles.statLabel}>Total Expenses</Text><Text style={styles.statValue}>Rs. {result.totalExpenses?.toFixed(2)}</Text></Card>
              <Card><Text style={[styles.statLabel, { color: result.netProfit >= 0 ? COLORS.secondary : COLORS.danger }]}>Net Profit</Text><Text style={[styles.statValue, { color: result.netProfit >= 0 ? COLORS.secondary : COLORS.danger }]}>Rs. {result.netProfit?.toFixed(2)}</Text></Card>
            </>
          )}
          {reportType === "stock" && (
            <>
              <Card><Text style={styles.statLabel}>Total Products</Text><Text style={styles.statValue}>{result.total}</Text></Card>
              <Card><Text style={[styles.statLabel, { color: COLORS.danger }]}>Low Stock Items</Text><Text style={[styles.statValue, { color: COLORS.danger }]}>{result.lowStockCount}</Text></Card>
              {result.lowStock?.map((p) => (
                <Card key={p._id}><Text style={styles.itemName}>{p.name}</Text><Text style={styles.itemSub}>Stock: {p.stockQuantity} / Reorder: {p.reorderLevel}</Text></Card>
              ))}
            </>
          )}
          {reportType === "treatments" && (
            <>
              <Card><Text style={styles.statLabel}>Total Schedules</Text><Text style={styles.statValue}>{result.total}</Text></Card>
              {result.schedules?.slice(0, 20).map((s) => (
                <Card key={s._id}><Text style={styles.itemName}>{s.patient?.name} - {s.treatment?.name}</Text><Text style={styles.itemSub}>{new Date(s.scheduleDate).toLocaleDateString()} • {s.status}</Text></Card>
              ))}
            </>
          )}
          {reportType === "doctors" && (
            <>
              <Card><Text style={styles.statLabel}>Total Appointments</Text><Text style={styles.statValue}>{result.total}</Text></Card>
              {Object.entries(result.byDoctor || {}).map(([name, count]) => (
                <Card key={name}><Text style={styles.itemName}>{name}</Text><Text style={styles.itemSub}>{count} appointments</Text></Card>
              ))}
            </>
          )}
          {reportType === "profit-loss" && (
            result.monthlyRevenue?.map((m) => {
              const exp = result.monthlyExpenses?.find((e) => e._id.y === m._id.y && e._id.m === m._id.m);
              const profit = m.revenue - (exp?.expenses || 0);
              return (
                <Card key={`${m._id.y}-${m._id.m}`}>
                  <Text style={styles.itemName}>{m._id.y}/{String(m._id.m).padStart(2, "0")}</Text>
                  <Text style={styles.itemSub}>Revenue: Rs.{m.revenue?.toFixed(2)} | Expenses: Rs.{(exp?.expenses || 0).toFixed(2)}</Text>
                  <Text style={[styles.itemSub, { color: profit >= 0 ? COLORS.secondary : COLORS.danger, fontWeight: "700" }]}>Net: Rs.{profit.toFixed(2)}</Text>
                </Card>
              );
            })
          )}
          {reportType === "purchases" && (
            <>
              <Card><Text style={styles.statLabel}>Total Purchases</Text><Text style={styles.statValue}>Rs. {result.total?.toFixed(2)} ({result.count} orders)</Text></Card>
            </>
          )}
          {reportType === "trending" && (
            result.trending?.map((t, i) => (
              <Card key={t.name}><Text style={styles.itemName}>#{i + 1} {t.name}</Text><Text style={styles.itemSub}>Qty sold: {t.quantity}</Text></Card>
            ))
          )}
        </View>
      )}

      {result?.error && <Text style={styles.error}>{result.error}</Text>}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  heading: { fontSize: 20, fontWeight: "800", color: COLORS.text, marginBottom: 14 },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted, marginBottom: 5 },
  types: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 14 },
  chip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.textMuted, fontSize: 13 },
  chipTextActive: { color: COLORS.white, fontWeight: "700" },
  dateRow: { flexDirection: "row", gap: 10 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 10, marginBottom: 12, color: COLORS.text },
  genBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 14, alignItems: "center" },
  genBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 15 },
  statLabel: { fontSize: 13, color: COLORS.textMuted },
  statValue: { fontSize: 22, fontWeight: "800", color: COLORS.primary, marginTop: 4 },
  itemName: { fontWeight: "700", color: COLORS.text },
  itemSub: { color: COLORS.textMuted, fontSize: 13, marginTop: 2 },
  error: { color: COLORS.danger, textAlign: "center", marginTop: 20 }
});
