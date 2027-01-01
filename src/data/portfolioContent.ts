import { cvContent } from './cvContent.ts'

export type LocaleCode = 'en' | 'pt'

export interface LocalizedText {
  en: string
  pt: string
}

export type ProjectArea = 'web' | 'systems'

export interface PortfolioProject {
  area: ProjectArea
  id: string
  title: LocalizedText
  status?: LocalizedText
  description: LocalizedText
  details: LocalizedText
  stack: string[]
  liveUrl?: string
  liveLinkLabel?: LocalizedText
  repoUrl: string
}

export interface ContactLink {
  id: string
  label: string
  value: string
  href: string
}

export interface SkillGroup {
  id: string
  title: LocalizedText
  items: LocalizedText[]
}

export interface ProfessionalExperience {
  id: string
  company: string
  role: LocalizedText
  period: LocalizedText
  highlights: LocalizedText[]
  stack: string[]
}

export const profile = {
  name: 'Vitor Cesarino Marchese',
  location: { en: 'São Paulo, Brazil', pt: 'São Paulo, Brasil' } satisfies LocalizedText,
  website: 'https://www.vitorcesarinomarchese.site/',
  role: {
    en: 'Software Developer',
    pt: 'Desenvolvedor de Software',
  } satisfies LocalizedText,
  intro: {
    en: 'I build recruitment tools at Genova and study Software Engineering at FIAP. My personal projects focus on Linux desktop software and networking with Rust, Go, and C++.',
    pt: 'Desenvolvo ferramentas de recrutamento na Genova e estudo Engenharia de Software na FIAP. Meus projetos pessoais exploram software desktop para Linux e redes com Rust, Go e C++.',
  } satisfies LocalizedText,
  bio: [
    {
      en: 'I\'m a software developer based in São Paulo, a Software Engineering student at FIAP, and a Software Development Intern at Genova since July 2026. I build recruitment and internal operations tools with React, TypeScript, PostgreSQL, and Supabase, including WhatsApp communication and AI-assisted candidate screening.',
      pt: 'Sou desenvolvedor de software em São Paulo, estudante de Engenharia de Software na FIAP e estagiário em Desenvolvimento de Software na Genova desde julho de 2026. Desenvolvo ferramentas de recrutamento e operações internas com React, TypeScript, PostgreSQL e Supabase, incluindo comunicação por WhatsApp e triagem de candidatos com IA.',
    },
    {
      en: 'My current projects include PlumCrate, a Sims 4 mod manager for Linux written in Rust, and Cloudy, a screen-sharing app for Linux and Windows (beta) built with C++ and Rust. I also build web apps and APIs, including a Go terminal chat client with a TypeScript backend.',
      pt: 'Meus projetos atuais incluem o PlumCrate, um gerenciador de mods do The Sims 4 para Linux escrito em Rust, e o Cloudy, um app de compartilhamento de tela para Linux e Windows (beta) feito em C++ e Rust. Também desenvolvo aplicações web e APIs, incluindo um cliente de chat no terminal em Go com backend TypeScript.',
    },
    {
      en: 'Previously, I worked as a freelance frontend developer at Westpoint with React, Next.js, and Cypress. I\'m interested in full stack opportunities where I can build useful software and keep developing my knowledge of Linux, networking, and systems programming. I speak Portuguese and English.',
      pt: 'Antes, trabalhei como desenvolvedor frontend freelancer na Westpoint com React, Next.js e Cypress. Busco oportunidades full stack para desenvolver software útil e aprofundar meus conhecimentos em Linux, redes e programação de sistemas. Falo português e inglês.',
    },
  ] satisfies LocalizedText[],
}

export const projects: PortfolioProject[] = [
  {
    id: 'plumcrate',
    area: 'systems',
    title: { en: 'PlumCrate', pt: 'PlumCrate' },
    status: { en: 'Alpha for Linux', pt: 'Alfa para Linux' },
    description: {
      en: 'A Sims 4 mod manager for Linux. It shows your mods by cover photo and turns each one on or off with a click.',
      pt: 'Gerenciador de mods do The Sims 4 para Linux. Mostra os mods pela foto de capa e liga ou desliga cada um com um clique.',
    },
    details: {
      en: 'Import folders or ZIPs, organize the real folders inside Mods, group mods into collections, and change many at once. Removed mods go to a trash you can restore from. With your own CurseForge API key, you can also search for mods, install them through the browser, and check for updates. The latest alpha opens the library faster.',
      pt: 'Importe pastas ou ZIPs, organize as pastas reais dentro de Mods, agrupe mods em coleções e altere vários de uma vez. Mods removidos vão para uma lixeira e podem ser restaurados. Com sua própria chave de API do CurseForge, também dá para buscar mods, instalar pelo navegador e verificar atualizações. A alfa mais recente abre a biblioteca mais rápido.',
    },
    stack: ['Rust', 'egui', 'AppImage'],
    liveUrl: 'https://plumcrate.vercel.app/',
    liveLinkLabel: { en: 'Project website', pt: 'Site do projeto' },
    repoUrl: 'https://github.com/VitorCesarinoMarchese/PlumCrate',
  },
  {
    id: 'cloudy',
    area: 'systems',
    title: { en: 'Cloudy', pt: 'Cloudy' },
    status: { en: 'Linux, with Windows in beta', pt: 'Linux, com Windows em beta' },
    description: {
      en: 'Share your screen and sound with friends. Send them a code, and encrypted video goes straight from your PC to theirs, with no account.',
      pt: 'Compartilhe sua tela e seu som com amigos. Envie um código, e o vídeo criptografado vai direto do seu PC para o deles, sem criar conta.',
    },
    details: {
      en: 'Up to eight friends can watch at once, at up to 1080p and 60 FPS. The bitrate drops when the connection is slow, and the stream recovers from lost packets and restarts. Streaming is written in C++23, the app in Rust, and the connection in Go. Sound and Windows arrived in v0.3.0-beta.1. Friends hear your games and music, but not Discord or other call apps.',
      pt: 'Até oito amigos podem assistir ao mesmo tempo, em até 1080p e 60 FPS. O bitrate diminui quando a conexão está lenta, e a transmissão se recupera de pacotes perdidos e reinícios. A transmissão é escrita em C++23, o app em Rust e a conexão em Go. O som e o Windows chegaram na v0.3.0-beta.1. Os amigos ouvem seus jogos e músicas, mas não o Discord nem outros apps de chamada.',
    },
    stack: ['C++23', 'Rust', 'Go', 'UDP', 'FFmpeg', 'PipeWire', 'libsodium'],
    repoUrl: 'https://github.com/VitorCesarinoMarchese/cloudy',
    liveUrl: 'https://github.com/VitorCesarinoMarchese/cloudy/releases',
    liveLinkLabel: { en: 'Downloads', pt: 'Downloads' },
  },
  {
    id: 'chat-terminal',
    area: 'web',
    title: { en: 'Chat Terminal', pt: 'Chat Terminal' },
    description: {
      en: 'Real-time chat that runs in the terminal. Add a friend, talk live, and come back later to the full conversation.',
      pt: 'Chat em tempo real que roda no terminal. Adicione um amigo, converse ao vivo e volte depois para a conversa completa.',
    },
    stack: ['Go', 'TypeScript', 'WebSockets', 'PostgreSQL', 'Prisma', 'Docker'],
    details: {
      en: 'The client is written in Go and the API in TypeScript. After a network failure, the client reconnects and loads what it missed, without gaps or duplicates. Refresh tokens work only once, and the server saves each message before sending it. An end-to-end test runs two real clients and cuts the network in the middle of a chat.',
      pt: 'O cliente é escrito em Go e a API em TypeScript. Após uma falha de rede, o cliente se reconecta e carrega o que perdeu, sem lacunas nem repetições. Os refresh tokens só funcionam uma vez, e o servidor salva cada mensagem antes de enviá-la. Um teste de ponta a ponta usa dois clientes reais e corta a rede no meio da conversa.',
    },
    repoUrl: 'https://github.com/VitorCesarinoMarchese/chat-terminal',
  },
  {
    id: 'portfolio',
    area: 'web',
    title: { en: 'Portfolio', pt: 'Portfólio' },
    description: {
      en: 'This site: a small KDE Plasma desktop in the browser, with windows you can drag and a 3D forest behind them.',
      pt: 'Este site: um pequeno desktop KDE Plasma no navegador, com janelas que você pode arrastar e uma floresta 3D ao fundo.',
    },
    stack: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS'],
    details: {
      en: 'A plain scrolling view has the same content and does not load the 3D scene. Both views work in English and Portuguese, on desktop and mobile. Browser checks cover the links, languages, and layouts.',
      pt: 'Uma visão contínua traz o mesmo conteúdo e não carrega a cena 3D. As duas visões funcionam em português e inglês, no computador e no celular. Verificações no navegador cobrem links, idiomas e layouts.',
    },
    liveUrl: 'https://www.vitorcesarinomarchese.site/',
    repoUrl: 'https://github.com/VitorCesarinoMarchese/portfolio',
  },
]

export const professionalExperience: ProfessionalExperience[] = cvContent.experience.map(
  ({ bullets, ...experience }) => ({ ...experience, highlights: bullets }),
)

export const contacts: ContactLink[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'vitorcesarino1@gmail.com',
    href: 'mailto:vitorcesarino1@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/VitorCesarinoMarchese',
    href: 'https://github.com/VitorCesarinoMarchese',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/vitor-cesarino',
    href: 'https://www.linkedin.com/in/vitor-cesarino/',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: {
      en: 'Frontend',
      pt: 'Frontend',
    },
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Mantine', 'HTML/CSS'].map((item) => ({ en: item, pt: item })),
  },
  {
    id: 'backend',
    title: {
      en: 'Backend',
      pt: 'Backend',
    },
    items: ['Node.js', 'Express', 'Go', 'REST APIs', 'WebSockets', 'JWT'].map((item) => ({ en: item, pt: item })),
  },
  {
    id: 'data',
    title: {
      en: 'Data',
      pt: 'Dados',
    },
    items: ['PostgreSQL', 'SQLite', 'MongoDB', 'Supabase'].map((item) => ({ en: item, pt: item })),
  },
  {
    id: 'systems',
    title: {
      en: 'Systems & desktop',
      pt: 'Sistemas e desktop',
    },
    items: ['C', 'C++23', 'Rust', 'UDP', 'FFmpeg', 'PipeWire', 'egui'].map((item) => ({ en: item, pt: item })),
  },
  {
    id: 'tooling',
    title: {
      en: 'Tools & testing',
      pt: 'Ferramentas e testes',
    },
    items: ['Git', 'Linux', 'Docker', 'CMake', 'Cypress', 'Vitest', 'Figma'].map((item) => ({ en: item, pt: item })),
  },
]

export const cvInfo = {
  files: {
    en: '/cv-en.pdf',
    pt: '/cv-pt.pdf',
  } satisfies Record<LocaleCode, string>,
  lastUpdated: '2026-12',
}

export const getCvFileUrl = (locale: LocaleCode): string => cvInfo.files[locale] ?? cvInfo.files.en

export const getLocalizedText = (value: LocalizedText, locale: LocaleCode): string => value[locale]
