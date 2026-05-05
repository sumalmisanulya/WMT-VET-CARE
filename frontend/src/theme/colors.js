export const COLORS = {
  primary: "#605ad0", // Indigo 600
  primaryDark: "#3730a3",
  primaryLight: "#eef2ff",
  secondary: "#0d9488", // Teal 600
  secondaryLight: "#f0fdfa",
  danger: "#e11d48",
  warning: "#f59e0b",
  info: "#0ea5e9",
  blue: "#3b82f6",
  white: "#ffffff",
  background: "#f1f5f9", // Slate 100
  card: "#ffffff",
  border: "#e2e8f0",
  text: "#1e293b", // Slate 800
  textMuted: "#64748b",
  textLight: "#94a3b8",
  success: "#10b981",
  pending: "#f59e0b",
  cancelled: "#e11d48",
  completed: "#10b981"
};

export const statusColor = (status) => {
  const map = {
    pending: COLORS.pending,
    completed: COLORS.completed,
    cancelled: COLORS.cancelled,
    active: COLORS.success,
    resolved: COLORS.textMuted,
    monitoring: COLORS.info,
    received: COLORS.completed,
    partial: COLORS.warning,
    paid: COLORS.completed,
    in_progress: COLORS.info
  };
  return map[status] || COLORS.textMuted;
};
