import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../components/sections/Hero'
import { Techniques } from '../components/sections/Techniques'
import { Care } from '../components/sections/Care'
import { Experience } from '../components/sections/Experience'
import { Faq } from '../components/sections/Faq'
import { Anamnesis } from '../components/sections/Anamnesis'
import { RabbitCrossing } from '../components/art/RabbitCrossing'
import { ScrollTrigger } from '../lib/gsap'

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    document.title = 'Sari Duarte Lash · Extensão de cílios'
  }, [])

  // âncora vinda de outra rota (ex.: /#faq)
  useEffect(() => {
    if (!hash) return
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh()
      document.getElementById(hash.slice(1))?.scrollIntoView()
    }, 120)
    return () => window.clearTimeout(t)
  }, [hash])

  return (
    <main id="conteudo">
      <Hero />
      <RabbitCrossing />
      <Techniques />
      <Care />
      <Experience />
      <Faq />
      <Anamnesis />
    </main>
  )
}
