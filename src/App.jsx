import { Routes, Route } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import PP_Newsletter from './pages/PP_Newsletter'
import PP_RamanSpec from './pages/PP_RamanSpec'
import PP_Unflipped from './pages/PP_Unflipped'

function App() {

  return (
    <>
      <NavBar />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/newsletter" element={<PP_Newsletter />} />
          <Route path="/raman-spec" element={<PP_RamanSpec />} />
          <Route path="/unflipped" element={<PP_Unflipped />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
