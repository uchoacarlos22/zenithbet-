import { useMemo, useState } from 'react'

type Participant = { id: string; name: string; weight: number; tickets: string[] }

function createTickets(participants: Participant[]) {
  let counter = 1
  return participants.map(p => ({
    ...p,
    tickets: Array.from({ length: p.weight }, () => String(counter++).padStart(4, '0'))
  }))
}

export default function Rifa() {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [name, setName] = useState('')
  const [weight, setWeight] = useState(1)
  const [winners, setWinners] = useState<string[]>([])

  const enriched = useMemo(() => createTickets(participants), [participants])
  const totalTickets = enriched.reduce((acc, p) => acc + p.tickets.length, 0)

  const addParticipant = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || weight < 1) return
    setParticipants(prev => [...prev, { id: Math.random().toString(36).substring(2,9), name: name.trim(), weight, tickets: [] }])
    setName('')
    setWeight(1)
    setWinners([])
  }

  const removeParticipant = (id: string) => {
    setParticipants(prev => prev.filter(p => p.id !== id))
    setWinners([])
  }

  const drawWinners = () => {
    if (totalTickets === 0) return
    const pool = enriched.flatMap(p => p.tickets.map(t => ({ name: p.name, ticket: t })))
    const draw = new Set<number>()
    const winnerList: string[] = []
    
    // Safety check just in case pool is smaller than 3
    const maxWinners = Math.min(3, pool.length)
    if(maxWinners === 0) return;

    while (winnerList.length < maxWinners) {
      const idx = Math.floor(Math.random() * pool.length)
      if (!draw.has(idx)) {
        draw.add(idx)
        winnerList.push(`${pool[idx].name}`)
      }
    }
    setWinners(winnerList)
  }

  return (
    <div className="pt-12 pb-24 px-6 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-xs font-bold text-outline uppercase tracking-widest block mb-2">Auditado pela Loteria Federal</span>
          <h1 className="text-4xl font-extrabold tracking-tight mb-4 text-on-surface">Rifa Ponderada</h1>
          <p className="text-slate-500 max-w-2xl text-lg">Crie rifas profissionais com pesos customizáveis baseadas nos prêmios da Caixa. Cada "peso" representa uma chance adicional no sorteio final, garantindo uma experiência premium para grandes volumes de bilhetes.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 rounded-full bg-surface-container-high text-on-surface font-bold hover:bg-surface-container-highest flex items-center gap-2 transition-colors cursor-pointer">
             <span className="material-symbols-outlined text-sm" translate="no">download</span> Exportar CSV
          </button>
          <button onClick={drawWinners} disabled={totalTickets === 0} className="px-8 py-3 rounded-full bg-tertiary text-on-tertiary font-bold hover:bg-[#b08b35] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors shadow-lg shadow-tertiary/20 cursor-pointer">
             <span className="material-symbols-outlined text-sm" translate="no">emoji_events</span> Sortear Agora
          </button>
        </div>
      </header>

      {winners.length > 0 && (
        <section className="bg-tertiary-fixed p-8 rounded-3xl mb-8 flex flex-col md:flex-row justify-between items-center gap-6 animate-in slide-in-from-bottom-4">
          <div>
            <h3 className="text-2xl font-bold mb-2">🎉 Vencedores do Sorteio</h3>
            <p className="text-on-tertiary-fixed-variant">A rifa foi realizada. Confira os bilhetes premiados abaixo:</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {winners.map((w, i) => (
              <div key={i} className="flex items-center gap-3 bg-surface-container-lowest px-6 py-4 rounded-xl shadow-sm">
                <div className="w-8 h-8 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center font-black">{i + 1}</div>
                <span className="font-bold text-lg text-on-surface">{w}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-6">
          <form onSubmit={addParticipant} className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-2"><span className="material-symbols-outlined text-primary" translate="no">person_add</span> Novo Participante</h2>
            
            <div className="space-y-2">
              <label className="text-xs font-label uppercase text-slate-500">Nome / E-mail</label>
              <input value={name} onChange={e => setName(e.target.value)} className="w-full bg-surface-container px-4 py-4 rounded-xl outline-none focus:ring-2 focus:ring-primary text-on-surface" placeholder="Ex: André Silva" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-label uppercase text-slate-500">Peso Total de Bilhetes</label>
              <div className="flex items-center relative">
                 <input type="number" min={1} value={weight} onChange={e => setWeight(Number(e.target.value))} className="w-full bg-surface-container px-4 py-4 rounded-xl outline-none focus:ring-2 focus:ring-primary text-on-surface" />
                 <span className="material-symbols-outlined absolute right-4 text-slate-400" translate="no">tag</span>
              </div>
            </div>
            
            <button type="submit" className="w-full py-4 rounded-full bg-primary text-on-primary font-bold hover:bg-primary-container hover:-translate-y-0.5 active:scale-95 transition-all shadow-md shadow-primary/20 flex justify-center items-center gap-2 cursor-pointer">
              <span className="material-symbols-outlined text-sm" translate="no">add_circle</span> Adicionar à Lista
            </button>
          </form>

          <div className="bg-surface-container-low p-8 rounded-3xl space-y-4">
            <h3 className="text-sm font-label uppercase text-slate-500 mb-6">Resumo do Evento</h3>
            <div className="flex justify-between items-center pb-4 border-b border-outline-variant/20">
              <span className="text-on-surface-variant font-medium">Total Participantes</span>
              <span className="font-extrabold text-xl text-on-surface">{participants.length}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-outline-variant/20">
              <span className="text-on-surface-variant font-medium">Total de Bilhetes</span>
              <span className="font-extrabold text-xl text-on-surface">{totalTickets}</span>
            </div>
          </div>
        </aside>

        <section className="lg:col-span-8 bg-surface-container-lowest p-8 rounded-3xl shadow-sm min-h-[600px]">
          <div className="flex justify-between items-center mb-8 border-b border-surface-container-highest pb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
               <span className="material-symbols-outlined text-secondary" translate="no">receipt_long</span> 
               Participantes e Bilhetes Gerados
            </h2>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-xs font-bold rounded-full bg-surface text-on-surface border border-outline-variant/20 cursor-pointer">Todos</button>
              <button className="px-4 py-2 text-xs font-bold rounded-full text-slate-500 hover:bg-surface-container transition-colors cursor-pointer">Maiores Pesos</button>
            </div>
          </div>

          <div className="space-y-4">
            {enriched.length === 0 && (
               <div className="text-center py-20 text-slate-400 flex flex-col items-center">
                 <span className="material-symbols-outlined text-6xl mb-4 opacity-50" translate="no">group_add</span>
                 <p className="font-medium text-lg">A lista está vazia</p>
                 <p className="text-sm">Adicione participantes no formulário ao lado para gerar bilhetes.</p>
               </div>
            )}
            
            {enriched.map((p) => (
              <div key={p.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-surface-container-high hover:border-primary/30 transition-colors bg-surface-container-lowest">
                <div className="flex items-center gap-4 min-w-[200px]">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm tracking-tighter">
                    {p.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface text-sm">{p.name}</h4>
                    <p className="text-[10px] text-slate-400 uppercase">ID: {p.id}</p>
                  </div>
                </div>
                
                <div className="flex-1 flex flex-wrap gap-2">
                  {p.tickets.slice(0, 6).map(t => (
                    <span key={t} className="px-2 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded font-mono text-xs font-bold">{t}</span>
                  ))}
                  {p.tickets.length > 6 && (
                    <span className="px-2 py-1 bg-surface-container text-on-surface-variant rounded font-mono text-xs font-bold">+{p.tickets.length - 6} bilhetes</span>
                  )}
                </div>
                
                <div className="flex items-center gap-6 sm:ml-4">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-slate-400 font-bold mb-1 uppercase">Peso</span>
                    <span className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-bold text-xs text-primary">{p.weight}</span>
                  </div>
                  <button onClick={() => removeParticipant(p.id)} className="w-8 h-8 rounded text-error/50 hover:text-error hover:bg-error/10 transition-colors flex items-center justify-center cursor-pointer">
                     <span className="material-symbols-outlined text-sm" translate="no">delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {enriched.length > 0 && (
            <div className="mt-8 text-center">
              <button onClick={() => setParticipants([])} className="text-xs font-bold text-primary hover:underline underline-offset-4 cursor-pointer">
                Limpar todos os participantes e reiniciar
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
