import { useRef, useState } from 'react'
import { Play } from '@phosphor-icons/react'

export function ChatDemo({ pt }: { pt: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  const start = () => {
    setStarted(true)
    video.current?.focus({ preventScroll: true })
    // A rejected play leaves the native controls visible, so the visitor can retry.
    void video.current?.play().catch(() => {})
  }

  return (
    <div className="chat-demo">
      <video
        ref={video}
        src="/projects/chat-terminal/demo.mp4"
        poster="/projects/chat-terminal/demo.webp"
        width="1500"
        height="620"
        controls={started}
        tabIndex={started ? 0 : -1}
        muted
        playsInline
        preload="none"
        aria-label={pt ? 'Gravação: Alice e Bob se cadastram, viram amigos e conversam ao vivo em dois terminais. Alice sai e volta para o histórico completo.' : 'Recording: Alice and Bob register, become friends, and chat live in two terminals. Alice leaves and returns to the full history.'}
      />
      {started ? null : <button type="button" onClick={start}><Play size={16} weight="fill" aria-hidden />{pt ? 'Ver gravação (25 s)' : 'Play recording (25 s)'}</button>}
    </div>
  )
}
