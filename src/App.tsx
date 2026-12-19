import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import HomePage from './pages/HomePage'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/semesters" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/semesters" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
