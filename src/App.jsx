import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'

// Root App component: susunan global halaman dengan Navbar, konten utama, dan Footer
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        {/* Komponen halaman Home berisi hero, about, projects, contact */}
        <Home />
      </main>
      <Footer />
    </div>
  )
}
