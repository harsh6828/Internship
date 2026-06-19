import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import DestinationsPage from './pages/DestinationsPage'
import EnquiryPage from './pages/EnquiryPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/destinations" element={<DestinationsPage />} />
      <Route path="/enquiry" element={<EnquiryPage />} />
    </Routes>
  )
}

export default App
