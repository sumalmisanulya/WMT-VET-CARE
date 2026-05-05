import { useCallback, useEffect, useState } from "react";
import { Alert, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View, Dimensions } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { api } from "../api/services";
import Card from "../components/Card";
import { useAuth } from "../context/AuthContext";
import { COLORS } from "../theme/colors";

const { width } = Dimensions.get("window");

const StatCard = ({ label, value, color, icon, iconType = "Ionicons" }) => {
  const IconComponent = iconType === "Ionicons" ? Ionicons : MaterialCommunityIcons;
  
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIconContainer, { backgroundColor: color + "15" }]}>
        <IconComponent name={icon} size={22} color={color} />
      </View>
      <View>
        <Text style={styles.statValue}>{value ?? 0}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    </View>
  );
};

const ActionButton = ({ label, icon, color, onPress }) => (
  <TouchableOpacity style={styles.actionBtn} onPress={onPress}>
    <View style={[styles.actionIcon, { backgroundColor: color }]}>
      <Ionicons name={icon} size={24} color={COLORS.white} />
    </View>
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

export default function DashboardScreen({ navigation }) {
  const { user, logout } = useAuth();
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await api.dashboard();
      setData(res.data);
    } catch {
      Alert.alert("Error", "Failed to load dashboard.");
    }
  }, []);

  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  useEffect(() => { load(); }, [load]);

  const stats = data?.stats || {};

  return (
    <ScrollView 
      style={styles.container} 
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={COLORS.primary} />}
    >
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.welcomeText}>Hello,</Text>
            <Text style={styles.nameText}>{user?.fullName}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>{user?.role?.toUpperCase()}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
            <Ionicons name="log-out-outline" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Stats Section */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Overview</Text>
        <View style={styles.statsGrid}>
          <StatCard label="Patients" value={stats.totalPatients} color={COLORS.primary} icon="paw" />
          <StatCard label="Today" value={stats.todayAppointments} color={COLORS.info} icon="calendar" />
          <StatCard label="Pending" value={stats.pendingAppointments} color={COLORS.warning} icon="time" />
          <StatCard label="Lab Req" value={stats.pendingLabs} color={COLORS.danger} icon="flask" iconType="MaterialCommunityIcons" />
        </View>

        <Text style={styles.sectionTitle}>Financial Summary</Text>
        <Card style={styles.revenueCard}>
          <View style={styles.revenueRow}>
            <View>
              <Text style={styles.revenueLabel}>This Month's Revenue</Text>
              <Text style={styles.revenueValue}>Rs. {(stats.monthRevenue || 0).toLocaleString()}</Text>
            </View>
            <View style={styles.revenueIcon}>
              <MaterialCommunityIcons name="trending-up" size={32} color={COLORS.success} />
            </View>
          </View>
          <View style={styles.revenueDivider} />
          <View style={styles.revenueFooter}>
            <Text style={styles.revenueFooterText}>Net Profit: </Text>
            <Text style={[styles.revenueFooterText, { fontWeight: "bold", color: COLORS.success }]}>
              Rs. {(stats.netProfit || 0).toLocaleString()}
            </Text>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          <ActionButton label="Patients" icon="people" color="#6366f1" onPress={() => navigation.navigate("Patients")} />
          <ActionButton label="Appointments" icon="calendar" color="#8b5cf6" onPress={() => navigation.navigate("Appointments")} />
          <ActionButton label="Treatments" icon="medkit" color="#ec4899" onPress={() => navigation.navigate("Treatments")} />
          <ActionButton label="Laboratory" icon="flask" color="#f59e0b" onPress={() => navigation.navigate("Lab")} />
          <ActionButton label="Inventory" icon="cube" color="#10b981" onPress={() => navigation.navigate("Products")} />
          <ActionButton label="Invoices" icon="receipt" color="#3b82f6" onPress={() => navigation.navigate("Invoices")} />
          <ActionButton label="Expenses" icon="wallet" color="#ef4444" onPress={() => navigation.navigate("Expenses")} />
          <ActionButton label="Reports" icon="bar-chart" color="#64748b" onPress={() => navigation.navigate("Reports")} />
          {user?.role === "admin" && (
            <ActionButton label="Users" icon="settings" color="#475569" onPress={() => navigation.navigate("Users")} />
          )}
        </View>

        {data?.recentAppointments?.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
              <TouchableOpacity onPress={() => navigation.navigate("Appointments")}>
                <Text style={styles.viewAll}>View All</Text>
              </TouchableOpacity>
            </View>
            {data.recentAppointments.map((a) => (
              <Card key={a._id} style={styles.appointmentCard}>
                <View style={styles.appointmentRow}>
                  <View style={styles.avatarCircle}>
                    <Text style={styles.avatarText}>{a.patient?.name?.charAt(0)}</Text>
                  </View>
                  <View style={styles.appointmentInfo}>
                    <Text style={styles.patientName}>{a.patient?.name}</Text>
                    <Text style={styles.ownerName}>{a.patient?.ownerName} • {a.patient?.species}</Text>
                  </View>
                  <View style={styles.timeInfo}>
                    <Text style={styles.timeText}>{a.appointmentTime}</Text>
                    <Text style={styles.dateText}>{new Date(a.appointmentDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</Text>
                  </View>
                </View>
              </Card>
            ))}
          </>
        )}
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    backgroundColor: COLORS.primary, 
    paddingTop: 60, 
    paddingBottom: 30, 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30,
    elevation: 10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20
  },
  headerContent: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24 },
  welcomeText: { color: COLORS.white, opacity: 0.8, fontSize: 14 },
  nameText: { color: COLORS.white, fontSize: 24, fontWeight: "bold" },
  roleBadge: { 
    backgroundColor: "rgba(255,255,255,0.2)", 
    alignSelf: "flex-start", 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 6, 
    marginTop: 8 
  },
  roleText: { color: COLORS.white, fontSize: 10, fontWeight: "bold", letterSpacing: 1 },
  logoutBtn: { backgroundColor: "rgba(255,255,255,0.15)", padding: 10, borderRadius: 12 },
  content: { paddingHorizontal: 20, marginTop: -20 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: COLORS.text, marginTop: 24, marginBottom: 16 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  viewAll: { color: COLORS.primary, fontSize: 14, fontWeight: "600", marginTop: 8 },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  statCard: { 
    width: (width - 60) / 2, 
    backgroundColor: COLORS.white, 
    borderRadius: 20, 
    padding: 16, 
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10
  },
  statIconContainer: { padding: 10, borderRadius: 12, marginRight: 12 },
  statValue: { fontSize: 20, fontWeight: "bold", color: COLORS.text },
  statLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  revenueCard: { padding: 20, borderRadius: 24, marginBottom: 8 },
  revenueRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  revenueLabel: { color: COLORS.textMuted, fontSize: 14, fontWeight: "500" },
  revenueValue: { fontSize: 26, fontWeight: "800", color: COLORS.text, marginTop: 4 },
  revenueIcon: { backgroundColor: COLORS.success + "15", padding: 12, borderRadius: 16 },
  revenueDivider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16 },
  revenueFooter: { flexDirection: "row", alignItems: "center" },
  revenueFooterText: { fontSize: 14, color: COLORS.textMuted },
  actionGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  actionBtn: { width: (width - 60) / 3, alignItems: "center", marginBottom: 20 },
  actionIcon: { width: 56, height: 56, borderRadius: 18, alignItems: "center", justifyContent: "center", marginBottom: 8, elevation: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8 },
  actionLabel: { fontSize: 12, fontWeight: "600", color: COLORS.text, textAlign: "center" },
  appointmentCard: { padding: 12, marginBottom: 12, borderRadius: 18 },
  appointmentRow: { flexDirection: "row", alignItems: "center" },
  avatarCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.primaryLight, alignItems: "center", justifyContent: "center" },
  avatarText: { color: COLORS.primary, fontWeight: "bold", fontSize: 18 },
  appointmentInfo: { flex: 1, marginLeft: 12 },
  patientName: { fontSize: 16, fontWeight: "bold", color: COLORS.text },
  ownerName: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  timeInfo: { alignItems: "flex-end" },
  timeText: { fontSize: 14, fontWeight: "bold", color: COLORS.primary },
  dateText: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 }
});
