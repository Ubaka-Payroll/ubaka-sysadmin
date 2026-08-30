import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth'
import { ToastProvider } from './components/Toast'
import { RequireAuth, Shell } from './components/RoleGates'
import Login from './views/Login'
import AdminSignup from './views/AdminSignup'
import Overview from './views/Overview'
import Containers from './views/Containers'
import Traffic from './views/Traffic'
import Database from './views/Database'
import Events from './views/Events'
import PlatformOverview from './views/platform/PlatformOverview'
import OwnerRequests from './views/platform/OwnerRequests'
import Subscriptions from './views/platform/Subscriptions'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<AdminSignup />} />

            <Route element={<RequireAuth />}>
              <Route element={<Shell />}>
                <Route path="/" element={<Overview />} />
                <Route path="/containers" element={<Containers />} />
                <Route path="/traffic" element={<Traffic />} />
                <Route path="/database" element={<Database />} />
                <Route path="/events" element={<Events />} />
                <Route path="/platform" element={<PlatformOverview />} />
                <Route path="/platform/requests" element={<OwnerRequests />} />
                <Route path="/platform/subscriptions" element={<Subscriptions />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
