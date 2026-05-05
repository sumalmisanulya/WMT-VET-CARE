<h1 align="center">Lashura VetCare Mobile</h1>

<p align="center">
  <strong>A Premium Full-Stack Veterinary Clinic Management Solution</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-Expo_SDK_54-blue?style=for-the-badge&logo=react" alt="React Native"/>
  <img src="https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js" alt="Node.js"/>
  <img src="https://img.shields.io/badge/MongoDB-Atlas-brightgreen?style=for-the-badge&logo=mongodb" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Auth-JWT-orange?style=for-the-badge" alt="JWT"/>
  <img src="https://img.shields.io/badge/Status-v2.0.0--Live-red?style=for-the-badge" alt="Status"/>
</p>

---

## 🌟 Overview

**Lashura VetCare Mobile** is a sophisticated, full-stack mobile application designed to streamline veterinary clinic operations. Built with a modern tech stack (React Native, Node.js, and MongoDB), it provides a seamless experience for managing patients, appointments, billing, inventory, and reporting—all from a high-performance mobile interface.

This project is the mobile companion to the VetCare ecosystem, featuring robust API integrations, real-time data synchronization, and a premium UI/UX optimized for clinical workflows.

---

## 🚀 Core Modules & Features

### 🔐 Secure Access
- **JWT Authentication**: Role-based access control (RBAC) for Admins, Doctors, and Staff.
- **Secure Session Management**: Encrypted credentials and token-based security.

### 🐾 Patient & Medical Management
- **Electronic Health Records (EHR)**: Comprehensive pet patient lifecycle management.
- **Medical History**: Track treatments, allergies, and chronic conditions.
- **Dynamic Scheduling**: Automated tracking of follow-up visits and medical procedures.

### 💳 Payment & Financial Management
- **Advanced Invoicing**: Generate professional, itemized invoices.
- **Partial Payments**: Record multiple payment installments for a single invoice.
- **Multi-Method Support**: Accept Cash, Card, Bank Transfers, and Cheques.
- **Expense Tracking**: Monitor clinic overheads and operating costs.

### 📱 SMS Notifications & Alerts
- **Automated Alerts**: Integrated with eSMS API for automated appointment reminders.
- **Custom Notifications**: Send medical updates and stock alerts directly to clients.

### 📅 Appointment System
- **Real-time Scheduling**: Efficient clinic flow management with status tracking.
- **Status Lifecycle**: Monitor visits from 'Pending' through to 'Completed'.

### 📦 Inventory & Pharmacy
- **Stock Management**: Real-time tracking of medical supplies and products.
- **Supplier Database**: Maintain supplier relationships and track purchase orders.

### 📊 Advanced Reporting
- **Business Intelligence**: 7+ specialized report types including Financial, Stock, and Profit/Loss analytics.

---

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| **Mobile Frontend** | React Native (Expo SDK 54), React Navigation v6 |
| **API Client** | Axios with interceptors for Auth |
| **Backend** | Node.js, Express.js (v2.0.0) |
| **Database** | MongoDB Atlas with Mongoose ORM |
| **Communication** | eSMS API Integration |
| **Security** | JWT, BcryptJS, CORS |
| **Logging** | Morgan (Dev/Production logging) |
| **Infrastructure** | Render (API), MongoDB Atlas (DB) |

---

## 📂 Project Structure

```text
VETCARE_mobile/
├── backend/            # Node.js + Express.js REST API
│   ├── src/models/     # Mongoose Schemas (Patient, Invoice, User, etc.)
│   ├── src/routes/     # API Endpoints & Auth Middleware
│   ├── src/services/   # External Services (SMS Service)
│   └── ...
└── frontend/           # React Native (Expo) Mobile App
    ├── android/        # Native Android Project Files (Prebuilt)
    ├── src/screens/    # UI Modules (Dashboard, Invoices, etc.)
    ├── src/api/        # Backend Integration (Axios Client)
    └── ...
```

---

## ⚙️ Installation & Setup

### 1. Backend Configuration
1. Navigate to the backend directory:
   ```powershell
   cd backend
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Setup environment variables (`.env`):
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_secure_secret
   # SMS Credentials (Optional)
   SMS_API_KEY=your_key
   ```
4. Start the server:
   ```powershell
   npm run dev
   ```

### 2. Mobile Configuration
1. Navigate to the frontend directory:
   ```powershell
   cd frontend
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Configure API base URL in `src/api/client.js`:
   - By default, it points to the **Live Render Backend**.
   - For local development, change to `http://YOUR_LOCAL_IP:5000/api`.
4. Launch the app:
   ```powershell
   npx expo start
   ```

---

## 🌐 Live Deployment & Build

### Backend (Live API)
- **Host**: Render
- **Endpoint**: `https://vetcare-app-4.onrender.com/api`
- **Health Check**: `GET /api/health`

### Native Android Build
The project includes a prebuilt `android` directory for local native builds.
To run on a connected Android device:
```powershell
npm run android
```

---

## 📝 API Summary (Key Endpoints)

- **GET /api/health**: Service status and DB connection check.
- **POST /api/auth/login**: Secure authentication.
- **GET /api/dashboard**: Clinic statistics overview.
- **GET /api/invoices**: Invoice management.
- **GET /api/patients**: Comprehensive patient records.

---

<p align="center">
  <em>Developed with ❤️ for the Veterinary Community.</em>
</p>