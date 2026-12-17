
import { Routes, Route } from 'react-router-dom'

import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Doctors from './pages/Doctors'
import Appointments from './pages/Appointments'
import NotFound from './pages/NotFound'

// Temporary dashboard demonstration
function DashboardHome() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">
        Welcome to SmartClinic
      </h1>

      <p className="mt-2 text-slate-500">
        Your dashboard layout is ready.
      </p>
    </div>
  )
}

function App() {
  return (
    <Routes>

      {/* Public Website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Dashboard */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  )
}

export default App
