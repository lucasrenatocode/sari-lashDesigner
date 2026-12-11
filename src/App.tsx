import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { TechniqueProvider } from './lib/technique-context'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import Home from './pages/Home'

const Privacy = lazy(() => import('./pages/Privacy'))

export default function App() {
  return (
    <TechniqueProvider>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacidade" element={<Privacy />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
      <Footer />
      <FloatingWhatsApp />
    </TechniqueProvider>
  )
}
