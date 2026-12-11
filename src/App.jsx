import { useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, Download, Github, Menu, X } from 'lucide-react'

import carouselSlides from '../public/images/carrossel-site/slides.json'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`
const apk = asset('downloads/go-song-2.1.0.apk')
const repo = 'https://github.com/th23dev/gosong_apk'
const company = import.meta.env.VITE_GOENGINE_URL || 'https://th23dev.github.io/goengine/'
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4c8ff8]'
const pill = 'text-xs font-semibold uppercase tracking-[0.14em] text-[#52647d]'

function DownloadButton({ dark = true, className = '' }) {
  return <a href={apk} download="GoSong-2.1.0.apk" className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 motion-reduce:transform-none ${focus} ${dark ? 'bg-[#171318] text-white hover:bg-[#32242f]' : 'bg-white text-[#181519] hover:bg-[#4c8ff8]'} ${className}`}><Download size={18} /> Baixar para Android</a>
}

const slideLabels = ['Player', 'Biblioteca', 'Fila', 'Letras', 'Equalizador', 'Temas', 'Estatísticas']
const tabs = carouselSlides.map((slide, index) => ({
  ...slide,
  label: slideLabels[index],
  title: slideLabels[index],
  image: asset(`images/carrossel-site/${slide.src}`),
}))

function App() {
  const previewDialog = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const carouselTrack = useRef(null)
  const [previewIndex, setPreviewIndex] = useState(0)
  const selected = tabs[previewIndex]
  const goToSlide = (index) => {
    const track = carouselTrack.current
    const slide = track?.children[index]
    if (!slide) return
    track.scrollTo({
      left: slide.offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  const changeSlide = (direction) => goToSlide((activeTab + direction + tabs.length) % tabs.length)
  const syncSlide = () => {
    const track = carouselTrack.current
    const start = track.scrollLeft
    let closest = 0
    let distance = Infinity
    Array.from(track.children).forEach((slide, index) => {
      const nextDistance = Math.abs(slide.offsetLeft - start)
      if (nextDistance < distance) { closest = index; distance = nextDistance }
    })
    setActiveTab(closest)
  }
  const navLinks = [['O app', '#sobre'], ['Recursos', '#recursos'], ['Dúvidas', '#duvidas']]

  return <>
    <a href="#conteudo" className="sr-only fixed left-4 top-4 z-50 rounded-lg bg-white p-4 focus:not-sr-only">Pular para o conteúdo</a>
    <div id="inicio" aria-hidden="true" />
    <header className="sticky top-3 z-30 mx-auto my-3 flex h-18 w-[calc(100%-24px)] max-w-[1400px] items-center justify-between rounded-[24px] border border-white/80 bg-white/95 px-4 shadow-[0_8px_30px_-16px_#182b4d40] backdrop-blur-xl md:my-5 md:w-[calc(100%-40px)] md:px-8">
      <a href="#inicio" aria-label="GoSong, início" className={`flex items-center gap-2.5 ${focus}`}><img src={asset('images/gosong-icon.svg')} alt="" width="36" height="36" className="size-9 rounded-xl" /><span className="font-['Manrope',sans-serif] text-2xl font-extrabold tracking-[-1.2px]">go<span className="text-[#3574d5]">song</span><span className="text-[#3574d5]">.</span></span></a>
      <nav aria-label="Navegação principal" className="hidden items-center gap-9 md:flex">{navLinks.map(([label, href]) => <a key={href} href={href} className={`text-sm text-[#635c64] transition hover:text-[#2867c5] ${focus}`}>{label}</a>)}</nav>
      <div className="flex items-center gap-3"><a href="#download" className={`rounded-full border border-[#d7d0d7] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#eb68a4] ${focus}`}>Baixar o app</a><button aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} className={`p-2 md:hidden ${focus}`}>{menuOpen ? <X /> : <Menu />}</button></div>
      {menuOpen && <nav id="mobile-menu" aria-label="Navegação móvel" className="absolute inset-x-0 top-[calc(100%+12px)] flex flex-col rounded-2xl border border-black/10 bg-white p-4 shadow-xl md:hidden">{navLinks.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className={`rounded-lg p-3 hover:bg-[#eb68a4] ${focus}`}>{label}</a>)}</nav>}
    </header>

    <main id="conteudo" className="mx-auto flex w-[calc(100%-24px)] max-w-[1400px] flex-col gap-10 md:w-[calc(100%-40px)] md:gap-14">
      <section id="sobre" aria-labelledby="hero-title" className="hero-section">
        <div aria-hidden="true" className="hero-wordmark">gosong</div>
        <div className="hero-layout">
          <div className="hero-copy">
            <span className="hero-eyebrow">Player offline para Android</span>
            <h1 id="hero-title">Sua música. Seu ritmo.<br /><span>Seu GoSong.</span></h1>
            <p>Suas músicas, playlists e letras sincronizadas. Mesmo sem internet.</p>
            <div className="hero-actions"><DownloadButton className="hero-download" /><a href="#recursos" className={`hero-secondary ${focus}`}>Conheça o app</a></div>
            <div className="hero-release"><span>Android · APK v2.1.0 · 20,6 MB</span><a href={repo} className={`inline-flex items-center gap-1.5 ${focus}`}><Github size={13} /> Código aberto</a></div>
          </div>
          <div className="phone-fan" role="group" aria-label="Telas do GoSong: equalizador, biblioteca, player, letras e estatísticas">
            {[{ slide: tabs[4], position: 'outer-left' }, { slide: tabs[6], position: 'outer-right' }, { slide: tabs[1], position: 'left' }, { slide: tabs[3], position: 'right' }, { slide: tabs[0], position: 'center' }].map(({ slide, position }) => <div key={position} className={`hero-phone hero-phone-${position}`}>
              <div className="hero-phone-status" aria-hidden="true"><span>9:41</span><span className="hero-phone-camera" /><span>▴ ▰</span></div>
              <img src={slide.image} alt={slide.alt} width="400" height="820" loading="eager" fetchPriority={position === 'center' ? 'high' : 'auto'} draggable={false} />
              <div className="hero-phone-home" aria-hidden="true" />
            </div>)}
          </div>
        </div>
      </section>

      <section id="recursos" aria-labelledby="features-title" className="scroll-mt-28">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 px-1"><h2 id="features-title" className="text-3xl font-semibold tracking-tight">Recursos</h2><p className="text-sm text-[#656c78]">Biblioteca, reprodução e ajustes de áudio.</p></div>
        <div className="features-grid">
          <article className="bento-card feature-library"><div><span className="text-xs font-medium text-[#aaa4ad]">Biblioteca</span><h3>Músicas, favoritos<br />e playlists</h3><p>Busque arquivos no celular, filtre pastas e crie seus mixes.</p></div><div className="library-podium" role="group" aria-label="Player, biblioteca e fila do GoSong">
              {[{ slide: tabs[0], rank: 'second' }, { slide: tabs[1], rank: 'first' }, { slide: tabs[2], rank: 'third' }].map(({ slide, rank }) => <div key={rank} className={`podium-phone podium-${rank}`}>
                <div className="podium-camera" aria-hidden="true" />
                <img src={slide.image} alt={slide.alt} width="400" height="820" loading="lazy" />
                <div className="podium-home" aria-hidden="true" />
              </div>)}
            </div></article>
          <article className="bento-card feature-lyrics"><span className={pill}>Letras</span><h3>Importe arquivos LRC</h3><p>Acompanhe os versos sincronizados ou abra uma letra em texto.</p>
            <div className="lyrics-wave" aria-hidden="true">
              <svg viewBox="0 0 320 80" fill="none">{[12, 20, 34, 18, 46, 60, 36, 24, 50, 68, 42, 26, 54, 76, 48, 30, 18, 40, 58, 32, 20, 44, 64, 38, 24, 48, 30, 16, 26, 12].map((height, index) => <rect key={index} x={index * 10.5 + 2} y={(80 - height) / 2} width="5" height={height} rx="2.5" fill="currentColor" opacity={index < 14 ? 0.85 : 0.22} />)}</svg>
              <div className="lyrics-timeline"><span /></div>
            </div><img src={tabs[3].image} alt={tabs[3].alt} width="400" height="820" loading="lazy" /></article>
          <article className="bento-card feature-equalizer"><div className="equalizer-copy"><span className={pill}>Áudio</span><h3>Equalizador de 5 bandas</h3><p>Ajuste as frequências e salve seus perfis de áudio.</p><a href="#telas" className={`mt-5 inline-block text-sm font-semibold underline underline-offset-4 ${focus}`}>Ver telas do app</a></div>
            <svg className="equalizer-art" viewBox="0 0 250 190" aria-hidden="true" fill="none">
              <rect x="1" y="1" width="248" height="188" rx="22" fill="#171717" />
              {[{ y: 88, label: '60' }, { y: 63, label: '230' }, { y: 105, label: '910' }, { y: 48, label: '3.6k' }, { y: 77, label: '14k' }].map(({ y, label }, index) => <g key={label}>
                <path d={`M${37 + index * 44} 30V142`} stroke="#454545" strokeWidth="4" strokeLinecap="round" />
                <path d={`M${37 + index * 44} ${y}V142`} stroke="#eb68a4" strokeWidth="4" strokeLinecap="round" />
                <rect x={27 + index * 44} y={y - 5} width="20" height="10" rx="5" fill="#eb68a4" />
                <text x={37 + index * 44} y="167" textAnchor="middle" fill="#bdbdbd" fontSize="10">{label}</text>
              </g>)}
            </svg></article>
          <article className="bento-card feature-themes"><div><span className={pill}>Aparência</span><h3>7 temas para o player</h3><p>Clean, Atmosfera, Vinil, Degradê, Minimalista, Capa em destaque e Retrô.</p></div><img src={tabs[5].image} alt={tabs[5].alt} width="400" height="820" loading="lazy" /></article>
          <article className="bento-card feature-queue"><div><span className={pill}>Reprodução</span><h3>Fila e temporizador</h3><p>Mude a ordem das faixas e programe quando a música deve parar.</p></div><img src={tabs[2].image} alt={tabs[2].alt} width="400" height="820" loading="lazy" /></article>
        </div>
      </section>

      <section id="telas" className="scroll-mt-28 overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-white px-6 py-10 md:px-10 md:py-12">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] lg:gap-12">
          <div className="min-w-0">
            <div><span className={pill}>Interface</span><h2 className="mt-6 font-['Manrope',sans-serif] text-4xl leading-tight font-semibold tracking-[-0.05em] md:text-5xl">Conheça as telas<br />do GoSong.</h2></div>
            <div className="mt-8 flex flex-wrap gap-2" aria-label="Escolher recurso">
              {tabs.map((slide, index) => <button key={slide.src} type="button" onClick={() => goToSlide(index)} aria-pressed={activeTab === index} aria-controls="app-carousel" className={`rounded-full px-4 py-2.5 text-sm transition ${focus} ${activeTab === index ? 'bg-[#19151a] text-white' : 'bg-[#f4f1f4] text-[#6a606b] hover:bg-[#4c8ff8] hover:text-[#171717]'}`}>{slide.label}</button>)}
            </div>
            <div aria-live="polite" aria-atomic="true" className="mt-8 min-h-36">
              <h3 className="text-2xl font-semibold tracking-tight">{tabs[activeTab].title}</h3>
              <p className="mt-3 max-w-96 leading-relaxed text-[#777078]">{tabs[activeTab].description}</p>
            </div>
            <div className="mt-6 flex items-start gap-3 border-t border-[#eee9ee] pt-6 text-sm leading-relaxed text-[#6e7e96]"><p>Deslize para ver as outras telas. Toque em uma captura para ampliar.</p></div>
          </div>
          <div role="region" aria-roledescription="carrossel" aria-label="Telas do GoSong" className="min-w-0">
            <div className="mb-5 flex items-center justify-end gap-3">
              <button type="button" onClick={() => changeSlide(-1)} aria-label="Tela anterior" aria-controls="app-carousel" className={`flex size-12 items-center justify-center rounded-full bg-[#4c8ff8] text-[#171717] transition hover:bg-[#eb68a4] ${focus}`}><ChevronLeft size={22} /></button>
              <span aria-live="polite" className="min-w-12 text-center text-sm text-[#62748e]">{activeTab + 1} / {tabs.length}</span>
              <button type="button" onClick={() => changeSlide(1)} aria-label="Próxima tela" aria-controls="app-carousel" className={`flex size-12 items-center justify-center rounded-full bg-[#4c8ff8] text-[#171717] transition hover:bg-[#eb68a4] ${focus}`}><ChevronRight size={22} /></button>
            </div>
            <div id="app-carousel" ref={carouselTrack} onScroll={syncSlide} tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                  event.preventDefault()
                  changeSlide(event.key === 'ArrowRight' ? 1 : -1)
                }
              }}
              className={`app-carousel ${focus}`}>
              {tabs.map((slide, index) => <figure key={slide.src} role="group" aria-roledescription="slide" aria-label={`${index + 1} de ${tabs.length}: ${slide.label}`} className="app-carousel-slide m-0">
                <button type="button" onClick={() => { setPreviewIndex(index); previewDialog.current.showModal() }} aria-label={`Ampliar captura: ${slide.label}`} className={`block w-full cursor-zoom-in rounded-[24px] bg-[#4c8ff8] p-3 transition-colors hover:bg-[#eb68a4] ${focus}`}>
                  <img src={slide.image} alt={slide.alt} width={slide.width} height={slide.height} loading="lazy" draggable={false} className="block h-auto w-full rounded-xl" />
                </button>
                <figcaption className="px-2 pt-5"><h3 className="text-xl font-semibold tracking-tight">{slide.title}</h3><p className="mt-2 text-sm leading-6 text-[#777078]">{slide.description}</p></figcaption>
              </figure>)}
            </div>
            <div className="mt-6 flex justify-center gap-1" aria-label="Escolher tela">
              {tabs.map((slide, index) => <button key={slide.src} type="button" onClick={() => goToSlide(index)} aria-label={`Ir para ${slide.label}`} aria-current={activeTab === index ? 'true' : undefined} className={`flex size-9 items-center justify-center rounded-full ${focus}`}><span className={`h-2 rounded-full transition-all motion-reduce:transition-none ${activeTab === index ? 'w-6 bg-[#3574d5]' : 'w-2 bg-[#cbd6e7]'}`} /></button>)}
            </div>
          </div>
          <dialog ref={previewDialog} aria-label="Captura ampliada do GoSong" onClick={(event) => { if (event.target === event.currentTarget) previewDialog.current.close() }} className="fixed inset-0 m-auto max-h-[95dvh] w-[min(95vw,480px)] overflow-y-auto rounded-2xl border border-white/20 bg-[#090909] p-4 text-white shadow-2xl backdrop:bg-black/80">
            <div className="sticky top-0 mb-4 flex items-center justify-between gap-4 rounded-xl bg-[#171717] px-4 py-2"><span>{selected.label}</span><button autoFocus type="button" onClick={() => previewDialog.current.close()} aria-label="Fechar captura ampliada" className={`rounded-lg p-2 hover:bg-white/10 ${focus}`}><X size={22} /></button></div>
            <img src={selected.image} alt={selected.alt} width="400" height="820" className="mx-auto block h-auto w-full max-w-[400px]" />
          </dialog>
        </div>
      </section>

      <section id="download" className="download-grid scroll-mt-28">
        <div className="bento-card download-copy"><span className={pill}>Instalação</span><h2 className="mt-4 text-4xl font-semibold tracking-tight">Baixe o GoSong</h2><p className="mt-4 text-[#46566c]">Versão 2.1.0 · 20,6 MB<br />Android 7.0 ou superior</p><DownloadButton className="mt-7" /></div>
        <ol className="bento-card install-steps">{[['Baixe o APK', 'Salve o arquivo no seu Android.'], ['Abra o arquivo', 'Se solicitado, permita a instalação pelo navegador nas configurações do Android.'], ['Adicione suas músicas', 'Autorize o acesso aos áudios para carregar os arquivos do celular.']].map(([title, text], index) => <li key={title}><span className="step-number">0{index + 1}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-[#656c78]">{text}</p></div></li>)}</ol>
      </section>

      <section id="duvidas" className="scroll-mt-5 rounded-[28px] bg-white px-6 py-14 md:px-14 md:py-20"><div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-[0.8fr_1.2fr]"><div><span className={pill}>Dúvidas frequentes</span><h2 className="mt-5 font-['Manrope',sans-serif] text-4xl font-semibold tracking-[-0.05em]">Instalação e uso.</h2><p className="mt-4 max-w-64 leading-relaxed text-[#777078]">Respostas sobre arquivos, permissões e personalização.</p></div><div>{[
        ['O GoSong funciona sem internet?', 'Sim. O GoSong reproduz os arquivos de áudio que já estão no seu celular. Depois de instalar, você pode ouvir sua coleção sem conexão com a internet.'],
        ['Posso baixar músicas pelo app?', 'O GoSong é um player de arquivos locais. Ele não oferece catálogo de streaming nem download de músicas por link. Adicione seus arquivos de áudio ao celular para ouvi-los no app.'],
        ['Como instalo o APK?', 'Abra esta página no seu Android e toque em “Baixar para Android”. Abra o arquivo baixado e siga as instruções do sistema. Se solicitado, autorize a instalação por esse navegador. O APK disponibilizado é para aparelhos Android 7.0 ou superior.'],
        ['Posso personalizar o player?', 'Sim. Você pode escolher temas, ajustar cores, organizar playlists e importar letras locais, inclusive no formato LRC com sincronização.'],
        ['Quem desenvolve o GoSong?', 'O GoSong é desenvolvido por Raffael Thauã (th23dev) e pela GoEngine. Os links para conhecer o desenvolvedor, a empresa e o código do projeto estão no rodapé.'],
      ].map(([question, answer]) => <details key={question} className="group border-b border-[#eae5ea] py-5 first:pt-0"><summary className={`flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium [&::-webkit-details-marker]:hidden ${focus}`}>{question}<ChevronDown size={18} className="shrink-0 text-[#708cb4] transition-transform group-open:rotate-180" /></summary><p className="mt-4 pr-5 text-sm leading-7 text-[#777078]">{answer}</p></details>)}</div></div></section>
    </main>

    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-columns">
          <div className="footer-intro"><span className="footer-kicker"><i aria-hidden="true" />GoSong para Android</span><p>Suas músicas offline.<br />Um projeto de código aberto.</p></div>
          <FooterLinks title="GoSong" links={[[ 'O app', '#sobre' ], ['Recursos', '#recursos'], ['Telas do app', '#telas']]} />
          <FooterLinks title="Instalação" links={[[ 'Baixar APK', apk ], ['Como instalar', '#download'], ['Dúvidas frequentes', '#duvidas']]} />
          <FooterLinks title="O projeto" links={[[ 'Código no GitHub', repo ], ['Reportar um problema', `${repo}/issues`], ['Raffael Thauã', 'https://github.com/th23dev']]} />
          <nav aria-label="Desenvolvimento" className="footer-contact"><h2>Desenvolvimento</h2><a href={company} className={focus}>Conheça a GoEngine <span aria-hidden="true">↗</span></a><a href="#inicio" className={`footer-top ${focus}`}>Voltar ao topo <span aria-hidden="true">↗</span></a></nav>
        </div>
        <a href={company} aria-label="Visitar o site da GoEngine" className={`footer-wordmark ${focus}`}>goengine</a>
        <p className="footer-copyright">© {new Date().getFullYear()} GoSong. Desenvolvido por Raffael Thauã e GoEngine.</p>
      </div>
    </footer>
  </>
}

function FooterLinks({ title, links }) {
  return <nav aria-label={title} className="footer-links"><h2>{title}</h2>{links.map(([label, href]) => <a key={label} href={href} download={href === apk ? 'GoSong-2.1.0.apk' : undefined} className={focus}>{label}</a>)}</nav>
}

export default App
