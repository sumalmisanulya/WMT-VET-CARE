import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext";
import { COLORS } from "../theme/colors";

import LoginScreen from "../screens/LoginScreen";
import DashboardScreen from "../screens/DashboardScreen";

import PatientsScreen from "../screens/patients/PatientsScreen";
import PatientFormScreen from "../screens/patients/PatientFormScreen";
import PatientDetailScreen from "../screens/patients/PatientDetailScreen";

import AppointmentsScreen from "../screens/appointments/AppointmentsScreen";
import AppointmentFormScreen from "../screens/appointments/AppointmentFormScreen";

import TreatmentsScreen from "../screens/treatments/TreatmentsScreen";
import TreatmentFormScreen from "../screens/treatments/TreatmentFormScreen";

import SchedulesScreen from "../screens/schedules/SchedulesScreen";
import ScheduleFormScreen from "../screens/schedules/ScheduleFormScreen";

import LabScreen from "../screens/lab/LabScreen";
import LabFormScreen from "../screens/lab/LabFormScreen";

import ProductsScreen from "../screens/products/ProductsScreen";
import ProductFormScreen from "../screens/products/ProductFormScreen";

import PurchasesScreen from "../screens/purchases/PurchasesScreen";
import PurchaseFormScreen from "../screens/purchases/PurchaseFormScreen";
import PurchaseDetailScreen from "../screens/purchases/PurchaseDetailScreen";

import InvoicesScreen from "../screens/invoices/InvoicesScreen";
import InvoiceFormScreen from "../screens/invoices/InvoiceFormScreen";
import InvoiceDetailScreen from "../screens/invoices/InvoiceDetailScreen";

import ExpensesScreen from "../screens/expenses/ExpensesScreen";
import ExpenseFormScreen from "../screens/expenses/ExpenseFormScreen";

import UsersScreen from "../screens/users/UsersScreen";
import UserFormScreen from "../screens/users/UserFormScreen";

import ReportsScreen from "../screens/reports/ReportsScreen";

const Stack = createNativeStackNavigator();

const headerStyle = {
  headerStyle: { backgroundColor: COLORS.primary },
  headerTintColor: COLORS.white,
  headerTitleStyle: { fontWeight: "700" }
};

export default function RootNavigator() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    );
  }

  return (
    <Stack.Navigator screenOptions={headerStyle}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: "VetCare Dashboard" }} />

      <Stack.Screen name="Patients" component={PatientsScreen} options={{ title: "Patients" }} />
      <Stack.Screen name="PatientForm" component={PatientFormScreen} options={{ title: "Patient" }} />
      <Stack.Screen name="PatientDetail" component={PatientDetailScreen} options={{ title: "Patient Profile" }} />

      <Stack.Screen name="Appointments" component={AppointmentsScreen} options={{ title: "Appointments" }} />
      <Stack.Screen name="AppointmentForm" component={AppointmentFormScreen} options={{ title: "Appointment" }} />

      <Stack.Screen name="Treatments" component={TreatmentsScreen} options={{ title: "Treatments" }} />
      <Stack.Screen name="TreatmentForm" component={TreatmentFormScreen} options={{ title: "Treatment" }} />

      <Stack.Screen name="Schedules" component={SchedulesScreen} options={{ title: "Treatment Schedules" }} />
      <Stack.Screen name="ScheduleForm" component={ScheduleFormScreen} options={{ title: "Schedule" }} />

      <Stack.Screen name="Lab" component={LabScreen} options={{ title: "Lab Requests" }} />
      <Stack.Screen name="LabForm" component={LabFormScreen} options={{ title: "Lab Request" }} />

      <Stack.Screen name="Products" component={ProductsScreen} options={{ title: "Products / Inventory" }} />
      <Stack.Screen name="ProductForm" component={ProductFormScreen} options={{ title: "Product" }} />

      <Stack.Screen name="Purchases" component={PurchasesScreen} options={{ title: "Purchases" }} />
      <Stack.Screen name="PurchaseForm" component={PurchaseFormScreen} options={{ title: "New Purchase" }} />
      <Stack.Screen name="PurchaseDetail" component={PurchaseDetailScreen} options={{ title: "Purchase Detail" }} />

      <Stack.Screen name="Invoices" component={InvoicesScreen} options={{ title: "Invoices & Billing" }} />
      <Stack.Screen name="InvoiceForm" component={InvoiceFormScreen} options={{ title: "New Invoice" }} />
      <Stack.Screen name="InvoiceDetail" component={InvoiceDetailScreen} options={{ title: "Invoice Detail" }} />

      <Stack.Screen name="Expenses" component={ExpensesScreen} options={{ title: "Expenses" }} />
      <Stack.Screen name="ExpenseForm" component={ExpenseFormScreen} options={{ title: "New Expense" }} />

      <Stack.Screen name="Users" component={UsersScreen} options={{ title: "User Management" }} />
      <Stack.Screen name="UserForm" component={UserFormScreen} options={{ title: "User" }} />

      <Stack.Screen name="Reports" component={ReportsScreen} options={{ title: "Reports" }} />
    </Stack.Navigator>
  );
}
