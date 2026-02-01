import { Navigate, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Booking } from './pages/Booking'
import { Dashboard } from './pages/Dashboard'
import { Maintenance } from './pages/Maintenance'
import { Confirm } from './pages/Confirm'
import { Login } from './pages/Login'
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
          <Route path="/agendar" element={<Booking />} />
          <Route path="/confirmar" element={<Confirm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/manutencao" element={<Maintenance />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
