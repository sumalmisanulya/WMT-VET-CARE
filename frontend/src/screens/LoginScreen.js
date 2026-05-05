import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  Dimensions
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import { COLORS } from "../theme/colors";

const { width } = Dimensions.get("window");

export default function LoginScreen() {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState("admin@vetcare.com");
  const [password, setPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async () => {
    if (!email || !password) {
      Alert.alert("Validation", "Email and password are required.");
      return;
    }
    const result = await login(email.trim(), password.trim());
    if (!result.ok) Alert.alert("Login Error", result.message);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.headerDecoration} />

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/icon.png")}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.appName}>Lashura VetCare</Text>
          <Text style={styles.subtitle}>Professional Clinic Management</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Welcome Back</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={20} color={COLORS.textLight} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                placeholderTextColor={COLORS.textLight}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color={COLORS.textLight} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholderTextColor={COLORS.textLight}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color={COLORS.textLight}
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.loginBtn, loading && styles.btnDisabled]}
            onPress={onSubmit}
            disabled={loading}
          >
            <Text style={styles.loginBtnText}>
              {loading ? "Authenticating..." : "Sign In"}
            </Text>
            {!loading && <Ionicons name="arrow-forward" size={20} color={COLORS.white} />}
          </TouchableOpacity>
        </View>

        <Text style={styles.footerText}>© 2026 Lashura VetCare Systems</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerDecoration: {
    position: "absolute",
    top: -100,
    left: -50,
    width: width + 100,
    height: 300,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 200,
    borderBottomRightRadius: 200,
    opacity: 0.8,
  },
  content: { flex: 1, justifyContent: "center", paddingHorizontal: 24, paddingTop: 40 },
  logoContainer: { alignItems: "center", marginBottom: 40 },
  logoImage: { width: 100, height: 100, borderRadius: 24, marginBottom: 16 },
  appName: { fontSize: 32, fontWeight: "800", color: COLORS.blue, marginBottom: 4 },
  subtitle: { fontSize: 14, color: "rgba(55, 55, 55, 0.8)", fontWeight: "500" },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 30,
    padding: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8
  },
  formTitle: { fontSize: 22, fontWeight: "bold", color: COLORS.text, marginBottom: 24, textAlign: "center" },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted, marginBottom: 8, marginLeft: 4 },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.background,
    borderRadius: 15,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 1,
    borderColor: "transparent"
  },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, fontSize: 15, color: COLORS.text, fontWeight: "500" },
  loginBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 15,
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8
  },
  btnDisabled: { opacity: 0.7 },
  loginBtnText: { color: COLORS.white, fontWeight: "bold", fontSize: 16, marginRight: 8 },
  footerText: { textAlign: "center", marginTop: 40, color: COLORS.textLight, fontSize: 12, letterSpacing: 1 }
});
