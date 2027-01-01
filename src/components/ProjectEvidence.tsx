import type { LocaleCode } from '../data/portfolioContent.ts'

const cloudySource = 'https://github.com/VitorCesarinoMarchese/cloudy/blob/01eabac1392ac14ad4454e11895619034118df04'
const plumSource = 'https://github.com/VitorCesarinoMarchese/PlumCrate/blob/c4620c2607e1f3fcf8800be62934a3f2d549b611'

export function ProjectEvidence({ projectId, locale }: { projectId: string; locale: LocaleCode }) {
  const pt = locale === 'pt'
  if (projectId === 'cloudy') {
    return (
      <div className="project-evidence">
        <figure className="architecture">
          <figcaption>{pt ? 'Como a transmissão funciona' : 'How the stream works'}</figcaption>
          <div className="architecture-machines">
            <div><strong>{pt ? 'Quem compartilha' : 'Sharing PC'}</strong><ol><li>{pt ? 'Captura da tela' : 'Screen capture'}</li><li>{pt ? 'Codificação H.264' : 'H.264 encoding'}</li></ol></div>
            <span className="architecture-transport">{pt ? 'UDP direto' : 'Direct UDP'} <span aria-hidden="true">→</span><small>{pt ? 'criptografado' : 'encrypted'}</small></span>
            <div><strong>{pt ? 'Quem assiste' : 'Watching PC'}</strong><ol><li>{pt ? 'Remontagem e decodificação' : 'Reassembly & decode'}</li><li>{pt ? 'Exibição no app' : 'Display in the app'}</li></ol></div>
          </div>
          <p className="architecture-feedback">← {pt ? 'Feedback do receptor ajusta o bitrate do emissor' : 'Receiver feedback adjusts the sender bitrate'}</p>
        </figure>
        <h5>{pt ? 'Duas máquinas Linux via Tailscale' : 'Two Linux machines over Tailscale'}</h5>
        <p>{pt ? 'Execução Release de 3 de outubro de 2026, com vídeo H.264 sintético em 320×180, em uma versão anterior, quando o projeto se chamava L.A.R.P. Estas medições foram coletadas no projeto e estão acompanhadas dos logs originais.' : 'Release run on October 3, 2026, using synthetic 320×180 H.264 video, on an earlier version, when the project was called L.A.R.P. These measurements were collected in the project and are backed by the original logs.'}</p>
        <dl className="evidence-metrics">
          <div><dt>{pt ? 'Meta de envio' : 'Sender target'}</dt><dd>30 FPS</dd></div>
          <div><dt>{pt ? 'Frames exibidos' : 'Frames presented'}</dt><dd>900 / 900</dd></div>
          <div><dt>{pt ? 'Decodificação média' : 'Mean decode time'}</dt><dd>{pt ? '2,571 ms' : '2.571 ms'}</dd></div>
          <div><dt>{pt ? 'Chamada de exibição média' : 'Mean presentation call'}</dt><dd>{pt ? '7,585 ms' : '7.585 ms'}</dd></div>
        </dl>
        <p>{pt ? 'O receptor mede a duração das chamadas de decodificação e apresentação. A apresentação inclui cópia RGB, escala e atualização SDL. Os tempos não incluem a varredura do monitor e não representam latência de ponta a ponta. O FPS é a meta do emissor, não uma garantia de entrega em outras redes.' : 'The receiver times decode and presentation calls. Presentation includes the RGB copy, scaling, and SDL update. These timings exclude display scanout and are not end-to-end latency. FPS is the sender target, not a delivery guarantee on other networks.'}</p>
        <p>{pt ? 'No teste adaptativo separado, o proxy descartou 20 pacotes de vídeo e oito respostas de feedback. Todos os 340 frames restantes foram decodificados e exibidos, sem corrupção. O bitrate caiu durante a perda e voltou a subir nos períodos limpos. Testes de sessão também cobrem reinícios e um bloqueio bidirecional de 1,5 segundo.' : 'In a separate adaptive test, the proxy dropped 20 video packets and eight feedback replies. All 340 surviving frames decoded and displayed without corruption. Bitrate fell during loss and increased during clean periods. Session tests also cover restarts and a 1.5-second bidirectional blackhole.'}</p>
        <h5>{pt ? 'Reproduzir a medição' : 'Reproduce the measurement'}</h5>
        <p>{pt ? 'Compile a mesma versão nas duas máquinas Linux. Substitua os endereços e o caminho do build no comando; o guia registra os pré-requisitos e o método completo.' : 'Build the same revision on both Linux machines. Replace the addresses and build path below; the guide records prerequisites and the full method.'}</p>
        <pre><code>{`python3 benchmarks/render.py build-release --frames 900 --fps 30 \
  --bind RECEIVER_TAILSCALE_IP --remote user@SENDER_TAILSCALE_IP \
  --remote-build /path/to/sender/build-release`}</code></pre>
        <p className="evidence-caveat">{pt ? 'Um PC com Windows 11 já compartilhou tela e som com um notebook Linux, mas assistir e jogar ainda não foram testados em um PC Windows real. O Microsoft Defender pode bloquear o instalador, que é novo e não tem assinatura; se isso acontecer, não contorne o aviso. Placas AMD e a latência de ponta a ponta também não foram testadas.' : 'One Windows 11 PC has shared its screen and sound with a Linux laptop, but watching and gaming are untested on a real Windows PC. Microsoft Defender may block the installer, which is new and unsigned; if it does, do not bypass the warning. AMD graphics and end-to-end latency are also untested.'}</p>
        <div className="evidence-links">
          <a href={`${cloudySource}/docs/rendering.md#two-machine-tailscale-acceptance-on-2026-10-03`} target="_blank" rel="noreferrer">{pt ? 'Método e resultados' : 'Method & results'}</a>
          <a href={`${cloudySource}/benchmarks/results/milestone-six-tailscale-release.log`} target="_blank" rel="noreferrer">{pt ? 'Log original' : 'Original log'}</a>
          <a href={`${cloudySource}/docs/adaptive.md`} target="_blank" rel="noreferrer">{pt ? 'Teste de perda de pacotes' : 'Packet-loss test'}</a>
          <a href={`${cloudySource}/docs/windows.md`} target="_blank" rel="noreferrer">{pt ? 'Guia do Windows' : 'Windows guide'}</a>
          <a href={`${cloudySource}/docs/session-verification.md`} target="_blank" rel="noreferrer">{pt ? 'Recuperação de sessões' : 'Session recovery'}</a>
        </div>
      </div>
    )
  }
  if (projectId === 'plumcrate') {
    return (
      <div className="project-evidence">
        <h5>{pt ? 'Executar a partir do código' : 'Run from source'}</h5>
        <p>{pt ? 'Requer Linux com sessão gráfica, Rust 1.98 ou mais recente e as dependências gráficas descritas no guia. Na raiz do repositório:' : 'Requires a graphical Linux session, Rust 1.98 or newer, and the graphics dependencies in the guide. From the repository root:'}</p>
        <pre><code>cargo run --manifest-path native/Cargo.toml --locked</code></pre>
        <ul>
          <li>{pt ? 'Importação e ativação: operações revisadas, metadados por mod e verificações de propriedade antes de alterar arquivos ou links. Arquivos não gerenciados não são removidos.' : 'Imports and activation: reviewed operations, per-mod metadata, and ownership checks before changing files or links. Unmanaged files are not removed.'}</li>
          <li>{pt ? 'Atualizações interrompidas: o download fica em um arquivo temporário. Tamanho, SHA-256, formato, arquitetura e versão são verificados antes da substituição. Falhas de rede ou verificação mantêm a aplicação instalada.' : 'Interrupted updates: downloads stay in a temporary file. Size, SHA-256, format, architecture, and version are checked before replacement. Network or verification failures leave the installed application unchanged.'}</li>
          <li>{pt ? 'Reversão: o AppImage anterior é preservado. A aplicação só fecha após a nova janela confirmar a inicialização; falhas restauram a versão anterior. Os testes cobrem instalação, backups e falhas de inicialização em diretórios temporários.' : 'Rollback: the previous AppImage is preserved. The application closes only after the new window acknowledges startup; failures restore the previous version. Tests exercise installation, backups, and startup failures in temporary directories.'}</li>
          <li>{pt ? 'Segurança de arquivos: a lixeira permite restaurar mods gerenciados. A recuperação de inicialização preserva caminhos alterados ou ambíguos. A verificação de catálogo usa bibliotecas sintéticas de até 10.000 grupos e confere que os arquivos de entrada não mudaram.' : 'File safety: trash supports restoring managed mods. Startup recovery preserves changed or ambiguous paths. Catalog verification uses synthetic libraries of up to 10,000 groups and checks that input files remain unchanged.'}</li>
        </ul>
        <figure className="app-screenshot"><img src="/projects/plumcrate/settings.webp" width="1440" height="1000" loading="lazy" alt={pt ? 'Configurações reais do PlumCrate com opções de aparência e pastas do jogo' : 'Actual PlumCrate settings with appearance options and game folders'} /><figcaption>{pt ? 'Configurações da aplicação, capturadas em um ambiente de demonstração.' : 'Application settings, captured in a demo environment.'}</figcaption></figure>
        <div className="evidence-links">
          <a href={`${plumSource}/docs/images/README.md`} target="_blank" rel="noreferrer">{pt ? 'Créditos das capas e método de captura' : 'Cover credits & capture method'}</a>
          <a href={`${plumSource}/docs/development.md`} target="_blank" rel="noreferrer">{pt ? 'Instalação e verificação' : 'Installation & verification'}</a>
          <a href={`${plumSource}/docs/app-updates.md`} target="_blank" rel="noreferrer">{pt ? 'Atualizações e testes de reversão' : 'Updates & rollback tests'}</a>
          <a href="https://github.com/VitorCesarinoMarchese/PlumCrate/releases" target="_blank" rel="noreferrer">{pt ? 'Consultar versões publicadas' : 'Check published releases'}</a>
        </div>
      </div>
    )
  }
  return null
}
