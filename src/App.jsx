import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import HealthDetails from './pages/HealthDetails'
import Alerts from './pages/Alerts'
import Communication from './pages/Communication'
import Profile from './pages/Profile'
import Navbar from './components/NavBar'
import Landing from './pages/Landing'
import Register from './pages/Register'

const App = () => {
  const [isDark, setIsDark] = useState(() => {
  return localStorage.getItem('darkMode') === 'true'
})

// Runs once on app startup
useEffect(() => {
  const saved = localStorage.getItem('darkMode')
  if (saved === 'true') {
    document.documentElement.classList.add('dark')
    setIsDark(true)
  }
}, [])

// Runs whenever isDark changes
useEffect(() => {
  if (isDark) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('darkMode', 'true')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('darkMode', 'false')
  }
}, [isDark])

  return (
    <BrowserRouter>
      <Routes>
        {/*No Navbar */}
        <Route path="/" element={<Landing isDark={isDark} setIsDark={setIsDark} />} />
        <Route path="/login" element={<Login isDark={isDark} setIsDark={setIsDark} />} />
        <Route path="/register" element={<Register isDark={isDark} setIsDark={setIsDark} />} />
        
        {/* All other pages - With Navbar */}
        <Route path="/dashboard" element={
          <>
            <Navbar isDark={isDark} setIsDark={setIsDark} />
            <Dashboard />
          </>
        } />
        <Route path="/health" element={
          <>
            <Navbar isDark={isDark} setIsDark={setIsDark} />
            <HealthDetails />
          </>
        } />
        <Route path="/alerts" element={
          <>
            <Navbar isDark={isDark} setIsDark={setIsDark} />
            <Alerts />
          </>
        } />
        <Route path="/communication" element={
          <>
            <Navbar isDark={isDark} setIsDark={setIsDark} />
            <Communication />
          </>
        } />
        <Route path="/profile" element={
          <>
            <Navbar isDark={isDark} setIsDark={setIsDark} />
            <Profile />
          </>
        } />

        
      </Routes>
    </BrowserRouter>
  )
}

export default App