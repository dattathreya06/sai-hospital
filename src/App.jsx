import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import SettingsPage from './pages/SettingsPage';

// Dashboards
import AdminDashboard from './pages/AdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import ReceptionistDashboard from './pages/ReceptionistDashboard';

// Admin Pages
import DoctorsPage from './pages/admin/DoctorsPage';
import DepartmentsPage from './pages/admin/DepartmentsPage';

// Doctor Pages
import AppointmentsPage from './pages/doctor/AppointmentsPage';
import PatientsPage from './pages/doctor/PatientsPage';

// Receptionist Pages
import QueuePage from './pages/receptionist/QueuePage';
import BookAppointmentPage from './pages/receptionist/BookAppointmentPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        {/* Shared Pages */}
        <Route path="/settings" element={<SettingsPage />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/doctors" element={<DoctorsPage />} />
        <Route path="/admin/departments" element={<DepartmentsPage />} />

        {/* Doctor Routes */}
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/doctor/appointments" element={<AppointmentsPage />} />
        <Route path="/doctor/patients" element={<PatientsPage />} />

        {/* Receptionist Routes */}
        <Route path="/receptionist" element={<ReceptionistDashboard />} />
        <Route path="/receptionist/queue" element={<QueuePage />} />
        <Route path="/receptionist/book" element={<BookAppointmentPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
