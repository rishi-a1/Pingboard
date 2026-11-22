import { Routes, Route, Navigate } from 'react-router-dom'
import Register from './Register.jsx'
import Login from './Login.jsx'
import Monitors from './Monitors.jsx'
import MonitorDetail from './MonitorDetail.jsx'   // new
import ProtectedRoute from './ProtectedRoute.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/monitors" replace />} />
      <Route
        path="/monitors"
        element={
          <ProtectedRoute>
            <Monitors />
          </ProtectedRoute>
        }
      />
      {/* new */}
      <Route
        path="/monitors/:id"
        element={
          <ProtectedRoute>
            <MonitorDetail />
          </ProtectedRoute>
        }
      />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}