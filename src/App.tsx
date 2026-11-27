import { useCallback, useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Capabilities } from './components/Capabilities'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Timeline } from './components/Timeline'
import { Pipeline } from './components/Pipeline'
import { Contact } from './components/Contact'

export type TechFilter = { key: string; label: string } | null

export default function App() {
  const [tech, setTech] = useState<TechFilter>(null)
  const [openId, setOpenId] = useState<string | null>(null)

  const pickTech = useCallback((f: TechFilter) => {
    setTech(f)
    if (f) requestAnimationFrame(() => document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' }))
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px 8% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [tech])

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Capabilities onOpen={setOpenId} />
        <Skills onPick={pickTech} />
        <Projects tech={tech} onClearTech={() => setTech(null)} openId={openId} setOpenId={setOpenId} />
        <Timeline onOpen={setOpenId} />
        <Pipeline />
        <Contact />
      </main>
    </>
  )
}
