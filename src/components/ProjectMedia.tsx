import type { CSSProperties } from 'react'
import type { LocaleCode } from '../data/portfolioContent.ts'
import { ChatDemo } from './ChatDemo.tsx'

// Background behind each print, sampled from that project's own interface.
const stages: Record<string, string> = {
  'chat-terminal': '#181818',
  cloudy: '#1d4a58',
  plumcrate: '#1b55b0',
  portfolio: '#4a3f35',
}

interface PrintProps {
  src: string
  width: number
  height: number
  alt: string
}

function Print({ src, width, height, alt }: PrintProps) {
  return <a href={src} target="_blank" rel="noreferrer"><img src={src} width={width} height={height} loading="lazy" alt={alt} /></a>
}

export function ProjectMedia({ projectId, locale }: { projectId: string; locale: LocaleCode }) {
  const stage = stages[projectId]
  if (!stage) return null
  const pt = locale === 'pt'

  return (
    <div className="project-media" style={{ '--stage': stage } as CSSProperties}>
      {projectId === 'chat-terminal' ? <ChatDemo pt={pt} /> : null}
      {projectId === 'cloudy' ? (
        <div className="project-media-pair">
          <Print src="/projects/cloudy/app.webp" width={460} height={620} alt={pt ? 'Cloudy enquanto compartilha a tela, com uma amiga assistindo e o código copiado' : 'Cloudy while sharing a screen, with one friend watching and the code copied'} />
          <Print src="/projects/cloudy/watching.webp" width={1102} height={620} alt={pt ? 'Um jogo de outro PC exibido no Cloudy, com botões de tela cheia e parar' : 'A game on another PC shown in Cloudy, with full screen and stop buttons'} />
        </div>
      ) : null}
      {projectId === 'plumcrate' ? <Print src="/projects/plumcrate/library.webp" width={1440} height={1000} alt={pt ? 'Biblioteca do PlumCrate com capas dos mods, busca, coleções e botões de ligar e desligar' : 'PlumCrate library with mod covers, search, collections, and on/off switches'} /> : null}
      {projectId === 'portfolio' ? <Print src="/projects/portfolio/desktop.webp" width={1440} height={900} alt={pt ? 'Este site na visão desktop, com uma janela aberta sobre uma floresta 3D' : 'This site in the desktop view, with a window open over a 3D forest'} /> : null}
    </div>
  )
}
