import { Navigate, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Booking } from './pages/Booking'
import { Dashboard } from './pages/Dashboard'
import { Maintenance } from './pages/Maintenance'
import { Confirm } from './pages/Confirm'
import { Login } from './pages/Login'
import { useAuth } from './context/AuthContext'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/agendar"
            element={
              <RequireAuth>
                <Booking />
              </RequireAuth>
            }
          />
          <Route
            path="/confirmar"
            element={
              <RequireAuth>
                <Confirm />
              </RequireAuth>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/manutencao"
            element={
              <RequireAuth>
                <Maintenance />
              </RequireAuth>
            }
          />
          <Route path="*" element={<Navigate to={useAuth().token ? '/' : '/login'} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

const RequireAuth = ({ children }: { children: React.ReactElement }) => {
  const { token } = useAuth()
  if (!token) return <Navigate to="/login" replace />
  return children
}

export default App
