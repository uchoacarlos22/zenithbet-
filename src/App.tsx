import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Cassino from './pages/Cassino'
import Bingo from './pages/Bingo'
import Rifa from './pages/Rifa'
import Futebol from './pages/Futebol'
import Resultados from './pages/Resultados'
import Perfil from './pages/Perfil'
import Ajuda from './pages/Ajuda'
import Termos from './pages/Termos'
import { ToastContainer } from './components/ToastContainer'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { BottomNav } from './components/BottomNav'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-surface flex flex-col font-body">
        <Header />

        <main className="flex-1 w-full relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cassino" element={<Cassino />} />
            <Route path="/bingo" element={<Bingo />} />
            <Route path="/rifa" element={<Rifa />} />
            <Route path="/futebol" element={<Futebol />} />
            <Route path="/resultados" element={<Resultados />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/ajuda" element={<Ajuda />} />
            <Route path="/termos" element={<Termos />} />
          </Routes>
        </main>

        <Footer />
        <BottomNav />
        <ToastContainer />
      </div>
    </Router>
  )
}

export default App
