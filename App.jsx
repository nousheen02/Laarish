import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ForParents from './pages/ForParents'
import ForSchools from './pages/ForSchools'
import VisionDiscovery from './pages/VisionDiscovery'
import SuperTeacher from './pages/SuperTeacher'
import About from './pages/About'
import Careers from './pages/Careers'
import Contact from './pages/Contact'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/parents" element={<ForParents />} />
          <Route path="/schools" element={<ForSchools />} />
          <Route path="/vision-discovery" element={<VisionDiscovery />} />
          <Route path="/super-teacher" element={<SuperTeacher />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
