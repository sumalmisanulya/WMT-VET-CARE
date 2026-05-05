import client from "./client";

export const api = {
  // Dashboard
  dashboard: () => client.get("/dashboard"),

  // Users
  getUsers: () => client.get("/users"),
  createUser: (data) => client.post("/users", data),
  updateUser: (id, data) => client.put(`/users/${id}`, data),
  deleteUser: (id) => client.delete(`/users/${id}`),

  // Patients
  getPatients: (search = "") => client.get(`/patients${search ? `?search=${search}` : ""}`),
  getPatient: (id) => client.get(`/patients/${id}`),
  createPatient: (data) => client.post("/patients", data),
  updatePatient: (id, data) => client.put(`/patients/${id}`, data),
  deletePatient: (id) => client.delete(`/patients/${id}`),

  getRecords: (patientId) => client.get(`/patients/${patientId}/records`),
  createRecord: (patientId, data) => client.post(`/patients/${patientId}/records`, data),
  deleteRecord: (patientId, id) => client.delete(`/patients/${patientId}/records/${id}`),

  getConditions: (patientId) => client.get(`/patients/${patientId}/conditions`),
  createCondition: (patientId, data) => client.post(`/patients/${patientId}/conditions`, data),
  updateCondition: (patientId, id, data) => client.put(`/patients/${patientId}/conditions/${id}`, data),
  deleteCondition: (patientId, id) => client.delete(`/patients/${patientId}/conditions/${id}`),

  // Appointments
  getAppointments: (status) => client.get(`/appointments${status ? `?status=${status}` : ""}`),
  getAppointment: (id) => client.get(`/appointments/${id}`),
  createAppointment: (data) => client.post("/appointments", data),
  updateAppointment: (id, data) => client.put(`/appointments/${id}`, data),
  completeAppointment: (id) => client.post(`/appointments/${id}/complete`),
  deleteAppointment: (id) => client.delete(`/appointments/${id}`),

  // Treatments
  getTreatments: () => client.get("/treatments"),
  createTreatment: (data) => client.post("/treatments", data),
  updateTreatment: (id, data) => client.put(`/treatments/${id}`, data),
  deleteTreatment: (id) => client.delete(`/treatments/${id}`),

  // Schedules
  getSchedules: (params = "") => client.get(`/schedules${params}`),
  getSchedule: (id) => client.get(`/schedules/${id}`),
  createSchedule: (data) => client.post("/schedules", data),
  updateSchedule: (id, data) => client.put(`/schedules/${id}`, data),
  completeSchedule: (id) => client.post(`/schedules/${id}/complete`),
  deleteSchedule: (id) => client.delete(`/schedules/${id}`),

  // Lab
  getLabs: (status) => client.get(`/lab${status ? `?status=${status}` : ""}`),
  getLab: (id) => client.get(`/lab/${id}`),
  createLab: (data) => client.post("/lab", data),
  updateLabStatus: (id, status) => client.post(`/lab/${id}/status`, { status }),
  deleteLab: (id) => client.delete(`/lab/${id}`),

  // Categories
  getCategories: () => client.get("/categories"),
  createCategory: (data) => client.post("/categories", data),
  updateCategory: (id, data) => client.put(`/categories/${id}`, data),
  deleteCategory: (id) => client.delete(`/categories/${id}`),

  // Suppliers
  getSuppliers: () => client.get("/suppliers"),
  createSupplier: (data) => client.post("/suppliers", data),
  updateSupplier: (id, data) => client.put(`/suppliers/${id}`, data),
  deleteSupplier: (id) => client.delete(`/suppliers/${id}`),

  // Products
  getProducts: (search = "") => client.get(`/products${search ? `?search=${search}` : ""}`),
  getProduct: (id) => client.get(`/products/${id}`),
  createProduct: (data) => client.post("/products", data),
  updateProduct: (id, data) => client.put(`/products/${id}`, data),
  updateStock: (id, data) => client.post(`/products/${id}/stock`, data),
  deleteProduct: (id) => client.delete(`/products/${id}`),

  // Purchases
  getPurchases: () => client.get("/purchases"),
  getPurchase: (id) => client.get(`/purchases/${id}`),
  createPurchase: (data) => client.post("/purchases", data),
  updatePurchase: (id, data) => client.put(`/purchases/${id}`, data),
  addPurchasePayment: (id, data) => client.post(`/purchases/${id}/payments`, data),
  addPurchaseReturn: (id, data) => client.post(`/purchases/${id}/returns`, data),
  deletePurchase: (id) => client.delete(`/purchases/${id}`),

  // Invoices
  getInvoices: () => client.get("/invoices"),
  getInvoice: (id) => client.get(`/invoices/${id}`),
  createInvoice: (data) => client.post("/invoices", data),
  updateInvoice: (id, data) => client.put(`/invoices/${id}`, data),
  addInvoicePayment: (id, data) => client.post(`/invoices/${id}/payments`, data),
  deleteInvoice: (id) => client.delete(`/invoices/${id}`),

  // Expenses
  getExpenses: () => client.get("/expenses"),
  createExpense: (data) => client.post("/expenses", data),
  updateExpense: (id, data) => client.put(`/expenses/${id}`, data),
  deleteExpense: (id) => client.delete(`/expenses/${id}`),
  getExpenseCategories: () => client.get("/expenses/categories"),
  createExpenseCategory: (data) => client.post("/expenses/categories", data),
  deleteExpenseCategory: (id) => client.delete(`/expenses/categories/${id}`),

  // Reports
  financialReport: (from, to) => client.get(`/reports/financial?from=${from}&to=${to}`),
  stockReport: () => client.get("/reports/stock"),
  treatmentReport: (from, to) => client.get(`/reports/treatments?from=${from}&to=${to}`),
  doctorReport: (from, to) => client.get(`/reports/doctors?from=${from}&to=${to}`),
  profitLossReport: (from, to) => client.get(`/reports/profit-loss?from=${from}&to=${to}`),
  purchasesReport: (from, to) => client.get(`/reports/purchases?from=${from}&to=${to}`),
  trendingReport: () => client.get("/reports/trending")
};
