import { Routes, Route } from 'react-router-dom'
import Register from './Register.jsx'
import Login from './Login.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<h1>Home</h1>} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}