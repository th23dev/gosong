import { useRef, useState } from 'react'
import { AudioLines, Check, ChevronDown, Download, Github, Headphones, Heart, Menu, Music2, Palette, Smartphone, WifiOff, X } from 'lucide-react'

import libraryScreen from './assets/library.png'
import lyricsScreen from './assets/lyrics.png'
import themesScreen from './assets/themes.png'
import playerScreen from './assets/player.png'
const screens = { library: libraryScreen, lyrics: lyricsScreen, themes: themesScreen, player: playerScreen }

const asset = (path) => `${import.meta.env.BASE_URL}${path}`
const apk = asset('downloads/go-song-2.1.0.apk')
const repo = 'https://github.com/th23dev/gosong_apk'
const company = import.meta.env.VITE_GOENGINE_URL || 'https://th23dev.github.io/goengine/'
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4c8ff8]'
const pill = 'inline-flex items-center gap-2 rounded-full bg-[#e9f0fc] px-3 py-1.5 text-sm font-medium text-[#365d99]'

function DownloadButton({ dark = true, className = '' }) {
  return <a href={apk} download="GoSong-2.1.0.apk" className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 motion-reduce:transform-none ${focus} ${dark ? 'bg-[#171318] text-white hover:bg-[#32242f]' : 'bg-white text-[#181519] hover:bg-[#edf4ff]'} ${className}`}><Download size={18} /> Baixar para Android</a>
}

function Phone({ screen = 'player', className = '', eager = false }) {
  return <div className={`relative w-[240px] rounded-[38px] border-[6px] border-[#252127] bg-[#090909] p-1 shadow-[0_25px_60px_-18px_#18081599] ring-1 ring-black/60 ${className}`}>
    <div className="absolute -right-[8px] top-24 h-12 w-[3px] rounded-r bg-[#343036]" />
    <div className="flex h-7 items-center justify-between px-5 text-[10px] font-semibold text-white" aria-hidden="true"><span>9:41</span><span className="h-2.5 w-14 rounded-full bg-black" /><span>▴ ▰</span></div>
    <img src={screens[screen]} alt={screen === 'player' ? 'Player do GoSong com capa em vinil, controles de reprodução e letra' : `Tela de ${screen === 'library' ? 'biblioteca' : screen === 'themes' ? 'temas' : 'letras'} do GoSong`} width="400" height="820" className="block w-full rounded-b-[26px]" loading={eager || screen === 'player' ? 'eager' : 'lazy'} />
    <div className="mx-auto my-2 h-1 w-20 rounded-full bg-white/70" />
  </div>
}

const tabs = [
  { label: 'Sua biblioteca', screen: 'library', title: 'Cada faixa tem seu lugar.', text: 'Reúna as músicas do seu celular, favorite o que você ama e crie mixes para cada momento.' },
  { label: 'Suas letras', screen: 'lyrics', title: 'Sinta cada palavra.', text: 'Importe letras em texto ou LRC e acompanhe suas músicas com letras sincronizadas.' },
  { label: 'Seu estilo', screen: 'themes', title: 'Um player com a sua cara.', text: 'Escolha temas, personalize as cores e encontre o visual que combina com o seu som.' },
]

function App() {
  const previewDialog = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const selected = tabs[activeTab]
  const navLinks = [['O app', '#sobre'], ['Recursos', '#recursos'], ['Dúvidas', '#duvidas']]

  return <>
    <a href="#conteudo" className="sr-only fixed left-4 top-4 z-50 rounded-lg bg-white p-4 focus:not-sr-only">Pular para o conteúdo</a>
    <div id="inicio" aria-hidden="true" />
    <header className="sticky top-3 z-30 mx-auto my-3 flex h-18 w-[calc(100%-24px)] max-w-[1560px] items-center justify-between rounded-[24px] border border-white/80 bg-white/95 px-4 shadow-[0_8px_30px_-16px_#182b4d40] backdrop-blur-xl md:my-5 md:w-[calc(100%-40px)] md:px-8">
      <a href="#inicio" aria-label="GoSong, início" className={`flex items-center gap-2.5 ${focus}`}><img src={asset('images/gosong-icon.svg')} alt="" width="36" height="36" className="size-9 rounded-xl" /><span className="font-['Manrope',sans-serif] text-2xl font-extrabold tracking-[-1.2px]">go<span className="text-[#3574d5]">song</span><span className="text-[#3574d5]">.</span></span></a>
      <nav aria-label="Navegação principal" className="hidden items-center gap-9 md:flex">{navLinks.map(([label, href]) => <a key={href} href={href} className={`text-sm text-[#635c64] transition hover:text-[#2867c5] ${focus}`}>{label}</a>)}</nav>
      <div className="flex items-center gap-3"><a href="#download" className={`rounded-full border border-[#d7d0d7] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#eb68a4]/15 ${focus}`}>Baixar o app</a><button aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} className={`p-2 md:hidden ${focus}`}>{menuOpen ? <X /> : <Menu />}</button></div>
      {menuOpen && <nav id="mobile-menu" aria-label="Navegação móvel" className="absolute inset-x-0 top-[calc(100%+12px)] flex flex-col rounded-2xl border border-black/10 bg-white p-4 shadow-xl md:hidden">{navLinks.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className={`rounded-lg p-3 hover:bg-pink-50 ${focus}`}>{label}</a>)}</nav>}
    </header>

    <main id="conteudo" className="mx-auto flex max-w-[1600px] flex-col gap-6 px-3 md:gap-8 md:px-5">
      <section aria-labelledby="hero-title" className="relative isolate min-h-[760px] overflow-hidden rounded-[28px] bg-[#79a9f4] md:min-h-[760px] lg:min-h-[800px]">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_90%,#c6ddff_0%,transparent_50%),radial-gradient(ellipse_at_100%_5%,#2763c4_0%,transparent_65%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[-10px] select-none text-center font-['Manrope',sans-serif] text-[24vw] leading-none font-extrabold tracking-[-0.085em] text-[#12478d]/15 min-[1600px]:text-[380px]">GOSONG</div>
        <div className="relative mx-auto grid max-w-[1350px] gap-8 px-6 pt-24 pb-20 md:grid-cols-[1fr_1.1fr] md:items-center md:px-12 md:pt-40 lg:pt-44">
          <div className="relative z-10 max-w-[500px]">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#173c71]/20 bg-white/15 px-3 py-1.5 text-xs font-semibold tracking-widest uppercase"><AudioLines size={15} /> Feito para sentir</span>
            <h1 id="hero-title" className="font-['Manrope',sans-serif] text-[clamp(3rem,5.2vw,5.4rem)] leading-[1.02] font-extrabold tracking-[-0.065em]">Sua música.<br />Seu ritmo.<br /><span className="text-white">Seu GoSong.</span></h1>
            <p className="mt-6 max-w-[350px] text-base leading-relaxed text-[#203f6d] md:text-lg">Dê play no que é seu. Suas músicas favoritas, em um player que combina com você. Até sem internet.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4"><DownloadButton /><a href="#recursos" className={`border-b border-[#203f6d]/40 py-1 text-sm font-medium ${focus}`}>Conheça o app</a></div>
            <p className="mt-4 flex items-center gap-2 text-xs text-[#294b79]"><Smartphone size={14} /> Android · APK v2.1.0 · 20,6 MB</p>
          </div>
          <div className="relative mx-auto mt-8 flex w-full max-w-[560px] items-center justify-center pb-4 md:mt-0">
            <div aria-hidden="true" className="absolute size-[310px] rounded-full border border-white/20 ring-[35px] ring-white/5 md:size-[410px]" />
            <div aria-hidden="true" className="absolute left-[50%] top-[24%] size-[230px] rounded-full border-[14px] border-[#242025] bg-[repeating-radial-gradient(circle,#181519_0px,#181519_3px,#373038_4px,#181519_5px)] shadow-xl lg:size-[280px]"><div className="absolute inset-[33%] flex items-center justify-center rounded-full bg-[#eb68a4]"><div className="size-5 rounded-full border-[7px] border-[#19151a] bg-[#ecb6d0]" /></div></div>
            <Phone className="relative z-10 rotate-[-7deg] transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none md:w-[255px] lg:w-[270px]" />
            <div className="absolute -left-1 top-[18%] z-20 flex items-center gap-3 rounded-2xl border border-white/40 bg-[#f0f6ff]/75 p-3 shadow-lg backdrop-blur-xl lg:left-0 lg:p-4"><span className="flex size-10 items-center justify-center rounded-xl bg-[#eb68a4]/20"><WifiOff size={20} /></span><div><p className="text-sm font-semibold">Modo offline</p><p className="text-xs text-[#466387]">Só você e o som.</p></div></div>
            <div className="absolute right-0 bottom-[18%] z-20 rounded-2xl border border-white/40 bg-[#f0f6ff]/80 px-4 py-3 shadow-lg backdrop-blur-xl"><div className="mb-2 flex items-center gap-3"><Heart size={18} className="fill-[#ce3b83] text-[#ce3b83]" /><span className="text-sm font-semibold">No repeat.</span></div><div aria-hidden="true" className="flex h-7 items-center gap-[4px]">{['h-3', 'h-5', 'h-3.5', 'h-7', 'h-4', 'h-6', 'h-2.5', 'h-5', 'h-7', 'h-4', 'h-6', 'h-3', 'h-4', 'h-6', 'h-3'].map((height, i) => <span key={i} className={`${height} w-[3px] rounded-full bg-[#bd3d7c]`} />)}</div></div>
          </div>
        </div>
        <div className="absolute inset-x-6 bottom-6 flex items-center justify-between border-t border-[#234c83]/15 pt-4 text-xs font-medium text-[#294b79] md:inset-x-12"><span>Menos conexão. Mais música.</span><span className="flex items-center gap-2"><Headphones size={15} /> Seu novo player favorito</span></div>
      </section>

      <section id="sobre" aria-labelledby="about-title" className="scroll-mt-5 overflow-hidden rounded-[28px] bg-white">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="px-7 py-10 md:px-12 md:py-14 lg:pr-16">
            <span className="text-sm font-semibold tracking-[0.15em] text-[#326dca] uppercase">Sua música. Código aberto.</span>
            <h2 id="about-title" className="mt-6 max-w-[650px] font-['Manrope',sans-serif] text-[clamp(2.2rem,3.8vw,4rem)] leading-[1.08] font-bold tracking-[-0.055em]">Aquelas músicas que<br className="hidden xl:block" /> você guarda.<br /><span className="text-[#326dca]">Agora, bem cuidadas.</span></h2>
            <p className="mt-6 max-w-[520px] text-base leading-7 text-[#656c78]">O GoSong é uma ferramenta de código aberto para escutar as músicas do seu Android, sem depender de streaming. Reúna seus arquivos em uma biblioteca, crie playlists e ouça mesmo com a tela apagada.</p>
            <a href={repo} className={`mt-5 inline-flex items-center gap-2 border-b border-[#326dca]/30 pb-1 text-sm font-semibold text-[#326dca] transition hover:text-[#184c9c] ${focus}`}><Github size={17} /> Explore o código no GitHub</a>
            <div className="mt-9 border-t border-[#e5eaf2]">
              {[
                ['Código à vista', 'Explore como o app funciona, acompanhe o projeto e compartilhe sugestões no GitHub.'],
                ['Do arquivo à playlist', 'Busque no celular, filtre pastas e salve suas favoritas.'],
                ['A letra acompanha', 'Importe letras LRC para acompanhar cada verso no player.'],
                ['O som continua', 'Reprodução em segundo plano e temporizador para parar na hora certa.'],
              ].map(([title, description]) => <div key={title} className="grid gap-1 border-b border-[#e5eaf2] py-4 sm:grid-cols-[170px_1fr] sm:gap-5"><h3 className="text-sm font-semibold text-[#242b37]">{title}</h3><p className="text-sm leading-6 text-[#656c78]">{description}</p></div>)}
            </div>
          </div>
          <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[#eaf1fc] px-7 pt-10 pb-8 lg:pt-12">
            <div className="mb-6 flex w-full max-w-[310px] items-center justify-between text-xs font-medium tracking-widest text-[#4b6488] uppercase"><span>Dentro do GoSong</span><Music2 size={17} /></div>
            <div className="w-full max-w-[310px] overflow-hidden rounded-[22px] bg-[#090909] p-3 shadow-[0_20px_45px_-20px_#163c7855]">
              <img src={libraryScreen} alt="Biblioteca do GoSong: favoritos em No repeat, criação de playlists em Novo mix e lista de músicas locais" width="400" height="820" loading="lazy" className="h-[380px] w-full object-cover object-top sm:h-[400px]" />
            </div>
            <div className="mt-6 flex w-full max-w-[310px] items-start gap-3"><WifiOff size={19} className="mt-0.5 shrink-0 text-[#326dca]" /><div><p className="text-sm font-semibold text-[#243c61]">Se está no celular, pode dar play.</p><p className="mt-1 text-sm leading-6 text-[#62748e]">Sem conexão para reproduzir seus arquivos.</p></div></div>
            <p className="mt-5 text-xs text-[#62748e]">Tela real do app · coleção de demonstração</p>
          </div>
        </div>
      </section>

      <section id="recursos" aria-label="Recursos do GoSong" className="grid scroll-mt-5 gap-6 md:gap-8 md:grid-cols-2">
        <article className="relative flex min-h-[570px] flex-col overflow-hidden rounded-[28px] bg-[#171519] px-7 pt-9 text-white md:px-12 md:pt-12"><span className="text-sm text-[#ee8cba]">Tudo no seu lugar</span><h2 className="mt-4 max-w-80 font-['Manrope',sans-serif] text-4xl leading-tight font-semibold tracking-[-0.04em]">Sua coleção.<br />Sem complicação.</h2><p className="mt-4 max-w-80 leading-relaxed text-[#aaa4ad]">Favoritos, playlists e aquela faixa que você sempre quer ouvir de novo.</p><Phone screen="library" className="mx-auto mt-10 mb-[-230px] w-[260px] rotate-[9deg]" /><span className="absolute right-7 bottom-7 rounded-full border border-white/15 bg-[#171519]/80 px-3 py-1.5 text-sm backdrop-blur">Organize. Encontre. Dê play.</span></article>
        <article className="relative flex min-h-[570px] flex-col overflow-hidden rounded-[28px] bg-[#e4ecfc] px-7 pt-9 md:px-12 md:pt-12"><span className="text-sm text-[#3560a9]">A sua vibe, em cada detalhe</span><h2 className="mt-4 max-w-80 font-['Manrope',sans-serif] text-4xl leading-tight font-semibold tracking-[-0.04em]">O som é seu.<br />O estilo também.</h2><p className="mt-4 max-w-80 leading-relaxed text-[#5e6c85]">Temas e cores para deixar o player tão único quanto o seu gosto musical.</p><div className="relative mt-12 flex justify-center"><div className="absolute top-10 size-80 rounded-full border border-[#4389f5]/15" /><div aria-hidden="true" className="relative flex size-44 rotate-[-12deg] items-center justify-center rounded-[42px] bg-[#171519] shadow-[0_30px_60px_-20px_#3264a980]"><AudioLines size={96} strokeWidth={2.5} className="text-[#eb68a4]" /></div><span className="absolute top-36 left-[15%] flex size-14 items-center justify-center rounded-2xl bg-white shadow-lg"><Palette className="text-[#5188dd]" size={25} /></span><div className="absolute right-[10%] top-8 flex gap-2 rounded-full bg-white p-3 shadow-md"><span className="size-6 rounded-full bg-[#eb68a4]" /><span className="size-6 rounded-full bg-[#4c8ff8]" /><span className="size-6 rounded-full bg-[#161616]" /></div></div></article>
      </section>

      <section className="overflow-hidden rounded-[28px] bg-white px-6 py-14 md:px-14 md:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1fr_440px] lg:gap-16">
          <div><span className={pill}>Por dentro do GoSong</span><h2 className="mt-6 font-['Manrope',sans-serif] text-4xl leading-tight font-semibold tracking-[-0.05em] md:text-5xl">Pequenos detalhes.<br />Um grande play.</h2><div role="tablist" aria-label="Explore as telas do app" className="mt-8 flex flex-wrap gap-2">{tabs.map((tab, index) => <button key={tab.screen} role="tab" id={`tab-${index}`} aria-selected={activeTab === index} aria-controls="app-panel" onClick={() => setActiveTab(index)} className={`rounded-full px-4 py-2.5 text-sm transition ${focus} ${activeTab === index ? 'bg-[#19151a] text-white' : 'bg-[#f4f1f4] text-[#6a606b] hover:bg-[#e9f0fc]'}`}>{tab.label}</button>)}</div><div id="app-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`} className="mt-8 min-h-32"><h3 className="text-2xl font-semibold tracking-tight">{selected.title}</h3><p className="mt-3 max-w-96 leading-relaxed text-[#777078]">{selected.text}</p></div><div className="mt-6 flex items-start gap-3 border-t border-[#eee9ee] pt-6 text-sm leading-relaxed text-[#6e7e96]"><Music2 size={20} className="shrink-0 text-[#3574d5]" /><p>Equalizador, temporizador e reprodução em segundo plano. Seu som acompanha o seu dia.</p></div></div>
          <figure className="m-0 flex w-full flex-col items-center rounded-[24px] bg-[#eef3fb] p-3 sm:p-5">
            <button type="button" onClick={() => previewDialog.current.showModal()} aria-label={`Ampliar captura: ${selected.label}`} className={`block w-full max-w-[400px] cursor-zoom-in overflow-hidden rounded-xl bg-[#090909] shadow-lg ${focus}`}>
              <img src={screens[selected.screen]} alt={`Captura original do guia do GoSong: ${selected.label}`} width="400" height="820" loading="eager" className="block h-auto w-full" />
            </button>
            <figcaption className="mt-4 text-center text-sm leading-6 text-[#62748e]">Captura do guia do app, sem cortes.<br />Clique para ampliar.</figcaption>
          </figure>
          <dialog ref={previewDialog} aria-label="Captura ampliada do GoSong" onClick={(event) => { if (event.target === event.currentTarget) previewDialog.current.close() }} className="fixed inset-0 m-auto max-h-[95dvh] w-[min(95vw,480px)] overflow-y-auto rounded-2xl border border-white/20 bg-[#090909] p-4 text-white shadow-2xl backdrop:bg-black/80">
            <div className="sticky top-0 mb-4 flex items-center justify-between gap-4 rounded-xl bg-[#171717] px-4 py-2"><span>{selected.label}</span><button autoFocus type="button" onClick={() => previewDialog.current.close()} aria-label="Fechar captura ampliada" className={`rounded-lg p-2 hover:bg-white/10 ${focus}`}><X size={22} /></button></div>
            <img src={screens[selected.screen]} alt={`Captura completa do guia do GoSong: ${selected.label}`} width="400" height="820" className="mx-auto block h-auto w-full max-w-[400px]" />
          </dialog>
        </div>
      </section>

      <section id="download" className="relative overflow-hidden rounded-[28px] bg-[#79a9f4] px-6 py-16 text-center md:py-20"><div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-56 size-[550px] rounded-full border-[60px] border-white/10" /><div className="relative"><span className="inline-flex items-center gap-2 text-sm font-medium"><Headphones size={18} /> Sua próxima música está te esperando</span><h2 className="mt-5 font-['Manrope',sans-serif] text-4xl leading-tight font-extrabold tracking-[-0.06em] md:text-6xl">O mundo no mudo.<br />O seu som no máximo.</h2><p className="mt-5 text-[#23446f]">Leve o GoSong no bolso. O resto é dar play.</p><DownloadButton className="mt-8" /><p className="mt-4 text-sm text-[#23446f]">Versão 2.1.0 · APK de 20,6 MB · Android 7.0 ou superior</p><div className="mx-auto mt-10 grid max-w-[820px] gap-4 text-left sm:grid-cols-3">{[['Baixe o APK', 'Salve o arquivo no seu Android.'], ['Instale o GoSong', 'Se solicitado, permita a instalação pelo navegador nas configurações do Android.'], ['Encontre seu som', 'Autorize o acesso aos áudios e dê play nas músicas do seu celular.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-[#234c83]/15 bg-white/20 p-5"><span className="flex items-center gap-2 text-sm font-semibold"><Check size={16} />{title}</span><p className="mt-2 text-sm leading-relaxed text-[#23446f]">{text}</p></div>)}</div></div></section>

      <section id="duvidas" className="scroll-mt-5 rounded-[28px] bg-white px-6 py-14 md:px-14 md:py-20"><div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-[0.8fr_1.2fr]"><div><span className={pill}>Dúvidas frequentes</span><h2 className="mt-5 font-['Manrope',sans-serif] text-4xl font-semibold tracking-[-0.05em]">Antes do play.</h2><p className="mt-4 max-w-64 leading-relaxed text-[#777078]">Tudo o que você precisa saber para começar.</p></div><div>{[
        ['O GoSong funciona sem internet?', 'Sim. O GoSong reproduz os arquivos de áudio que já estão no seu celular. Depois de instalar, você pode ouvir sua coleção sem conexão com a internet.'],
        ['Posso baixar músicas pelo app?', 'O GoSong é um player de arquivos locais. Ele não oferece catálogo de streaming nem download de músicas por link. Adicione seus arquivos de áudio ao celular para ouvi-los no app.'],
        ['Como instalo o APK?', 'Abra esta página no seu Android e toque em “Baixar para Android”. Abra o arquivo baixado e siga as instruções do sistema. Se solicitado, autorize a instalação por esse navegador. O APK disponibilizado é para aparelhos Android 7.0 ou superior.'],
        ['Posso personalizar o player?', 'Sim. Você pode escolher temas, ajustar cores, organizar playlists e importar letras locais, inclusive no formato LRC com sincronização.'],
        ['Quem desenvolve o GoSong?', 'O GoSong é desenvolvido por Raffael Thauã (th23dev) e pela GoEngine. Os links para conhecer o desenvolvedor, a empresa e o código do projeto estão no rodapé.'],
      ].map(([question, answer]) => <details key={question} className="group border-b border-[#eae5ea] py-5 first:pt-0"><summary className={`flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium [&::-webkit-details-marker]:hidden ${focus}`}>{question}<ChevronDown size={18} className="shrink-0 text-[#708cb4] transition-transform group-open:rotate-180" /></summary><p className="mt-4 pr-5 text-sm leading-7 text-[#777078]">{answer}</p></details>)}</div></div></section>
    </main>

    <footer className="mt-6 md:mt-8 overflow-hidden bg-[#0e0d0c] pt-16 pb-7 text-[#eeece8] md:pt-24"><div className="mx-auto w-[calc(100%-48px)] max-w-[1280px] md:w-[calc(100%-96px)]"><div className="grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-[1.5fr_repeat(4,1fr)]"><div className="col-span-2 lg:col-span-1"><span className="text-sm tracking-wide text-[#9f9a95] uppercase">Da ideia ao digital.</span><p className="mt-4 text-lg leading-8 text-[#c2bdb7]">Design que inspira.<br />Tecnologia que move.</p></div><FooterLinks title="GoSong" links={[[ 'O app', '#sobre' ], ['Recursos', '#recursos'], ['Baixar APK', apk]]} /><FooterLinks title="O projeto" links={[[ 'Código no GitHub', repo ], ['Dúvidas frequentes', '#duvidas']]} /><FooterLinks title="Desenvolvimento" links={[[ 'Raffael Thauã', 'https://github.com/th23dev' ], ['GoEngine', company]]} /><FooterLinks title="Vamos conversar" links={[[ 'Conheça a GoEngine', company ], ['Voltar ao topo', '#inicio']]} /></div><a href={company} aria-label="Visitar o site da GoEngine" className="mt-14 mb-2 block select-none rounded-lg transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4c8ff8] bg-gradient-to-b from-[#33302f] via-[#201d1c] to-[#0e0d0c] bg-clip-text text-center font-['Manrope',sans-serif] text-[19vw] leading-[1.2] font-extrabold tracking-[-0.075em] text-transparent min-[1500px]:text-[275px]">goengine</a><div className="flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-center text-xs leading-6 text-[#9f9a95] md:flex-row md:text-left"><span>© {new Date().getFullYear()} GoSong. Desenvolvido por <a href="https://github.com/th23dev" className={`text-[#c2bdb7] hover:text-[#eb68a4] ${focus}`}>Raffael Thauã</a> e <a href={company} className={`text-[#c2bdb7] hover:text-[#eb68a4] ${focus}`}>GoEngine</a>.</span><a href={repo} className={`flex items-center gap-2 hover:text-[#eb68a4] ${focus}`}><Github size={15} /> Feito para quem vive música.</a></div></div></footer>
  </>
}

function FooterLinks({ title, links }) {
  return <nav aria-label={title}><h2 className="mb-4 text-sm font-medium tracking-wide text-[#9f9a95] uppercase">{title}</h2><div className="flex flex-col items-start">{links.map(([label, href]) => <a key={label} href={href} download={href === apk ? 'GoSong-2.1.0.apk' : undefined} className={`py-1.5 text-sm leading-6 transition-colors hover:text-[#eb68a4] ${focus}`}>{label}</a>)}</div></nav>
}

export default App
