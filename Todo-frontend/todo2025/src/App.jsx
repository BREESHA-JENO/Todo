import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import PrivateRoute from './components/PrivateRoute'
import './App.css'
import LoginLogic from './Components/Login_logic'
import SignupLogic from './Components/Signup_logic'
import DashboardLogic from './Components/Dashboard_logic'

export default function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/signup" element={<SignupLogic />} />
        <Route path="/login" element={<LoginLogic />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardLogic />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  )
}
