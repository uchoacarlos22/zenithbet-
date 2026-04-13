import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <section className="mb-20">
        <div className="relative rounded-3xl overflow-hidden bg-primary p-12 md:p-20 text-on-primary min-h-[400px] flex flex-col justify-center shadow-xl">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover opacity-30" 
              alt="abstract flowing blue liquid waves" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY4q8lxnkKU2L8cA7KBKUGTYbAiF8rZcVk3UbHSJtvLuk3ZCH0Fa-I9Y-X_xKZ6b-z8URGTqqlniN_xvsEoZBcmP0sXmkbdp0elZI9iMqyF63yqsIaONXRtUbB1kKjFVtXjE38bx5YPXEw2UpRovA5nW7fJlDWJ-oYVe9E97wYKbgnrAAlX9F_8r_081k-rhj5BjmBuozcNmbhrtmLwt1yJoHuau2BiF01ENWOmJy36UkQ0SIHVLLBzwmt-aeRF2SbInaXQ6gOcA"
            />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-tight">
              A Sorte com <br />Elegância Editorial.
            </h1>
            <p className="text-xl text-primary-fixed mb-8 font-medium">
              Experimente a nova era dos jogos digitais. Segurança, transparência e prêmios exclusivos em uma plataforma premium.
            </p>
            <div className="flex gap-4">
              <button className="bg-surface-container-lowest text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-fixed transition-colors active:scale-95 duration-150 ease-in-out cursor-pointer shadow-md">
                Começar Agora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Access Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1: Cassino & Slots */}
        <Link to="/cassino" className="group flex flex-col bg-surface-container-lowest rounded-xl p-8 transition-all duration-300 hover:bg-[#f48120]/10 hover:shadow-lg hover:-translate-y-1 block border border-transparent shadow-sm hover:border-[#f48120]/20">
          <div className="w-16 h-16 rounded-2xl bg-[#f48120]/10 flex items-center justify-center mb-8 transition-transform group-hover:scale-110">
            <span className="material-symbols-outlined text-[#f48120] text-4xl" translate="no">casino</span>
          </div>
          <h3 className="text-2xl font-bold mb-4 text-on-surface">Cassino & Slots</h3>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Sinta a emoção dos slots e roletas virtuais. Multiplique as suas apostas no Fortune Tiger e muito mais.
          </p>
          <div className="mt-auto flex items-center gap-2 text-[#f48120] font-bold">
            <span>Jogar Agora</span>
            <span className="material-symbols-outlined text-sm" translate="no">arrow_forward</span>
          </div>
        </Link>
        
        {/* Card 2: Bingo Multiplayer */}
        <Link to="/bingo" className="group flex flex-col bg-surface-container-lowest rounded-xl p-8 transition-all duration-300 hover:bg-secondary-fixed-dim/20 hover:shadow-lg hover:-translate-y-1 block border border-transparent shadow-sm hover:border-secondary/20">
          <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-8 transition-transform group-hover:scale-110">
            <span className="material-symbols-outlined text-secondary text-4xl" translate="no">groups</span>
          </div>
          <h3 className="text-2xl font-bold mb-4 text-on-surface">Bingo Multiplayer</h3>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Sinta a emoção do tempo real. Jogue contra outros participantes e grite BINGO em salas exclusivas de alto nível.
          </p>
          <div className="mt-auto flex items-center gap-2 text-secondary font-bold">
            <span>Entrar na Sala</span>
            <span className="material-symbols-outlined text-sm" translate="no">arrow_forward</span>
          </div>
        </Link>

        {/* Card 3: Rifa Ponderada */}
        <Link to="/rifa" className="group flex flex-col bg-surface-container-lowest rounded-xl p-8 transition-all duration-300 hover:bg-tertiary-fixed-dim/20 hover:shadow-lg hover:-translate-y-1 block border border-transparent shadow-sm hover:border-tertiary/20">
          <div className="w-16 h-16 rounded-2xl bg-tertiary/10 flex items-center justify-center mb-8 transition-transform group-hover:scale-110">
            <span className="material-symbols-outlined text-tertiary text-4xl" translate="no">confirmation_number</span>
          </div>
          <h3 className="text-2xl font-bold mb-4 text-on-surface">Rifa Ponderada</h3>
          <p className="text-slate-600 mb-8 leading-relaxed">
            O sistema de prêmios premium. Quanto mais você participa, mais chances tem de ganhar o "Golden Ticket".
          </p>
          <div className="mt-auto flex items-center gap-2 text-tertiary font-bold">
            <span>Adquirir Cotas</span>
            <span className="material-symbols-outlined text-sm" translate="no">arrow_forward</span>
          </div>
        </Link>
      </section>

      {/* Featured Jackpot Section */}
      <section className="mt-24 bg-surface-container-low rounded-3xl p-12 relative overflow-hidden shadow-sm border border-slate-200/50">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
          <div className="text-center md:text-left">
            <span className="inline-block px-4 py-1 bg-tertiary/10 text-tertiary rounded-full text-xs font-bold uppercase tracking-widest mb-4">Prêmio Acumulado</span>
            <h2 className="text-5xl md:text-7xl font-extrabold text-blue-900 tracking-tighter">
              R$ 2.450.000
            </h2>
            <p className="text-slate-500 mt-4 text-lg">Próximo sorteio em: <span className="font-bold text-on-surface">02d 14h 32m</span></p>
          </div>
          <button className="bg-primary-container text-on-primary-container px-12 py-5 rounded-full font-bold text-xl shadow-xl shadow-primary/20 hover:scale-105 transition-transform active:scale-95 cursor-pointer">
            Apostar Agora
          </button>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none flex items-center justify-center">
          <span className="material-symbols-outlined text-[200px]" translate="no" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
        </div>
      </section>
    </div>
  )
}
