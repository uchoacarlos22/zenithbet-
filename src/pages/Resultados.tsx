import { useState } from 'react';

const FUTEBOL_MOCK = [
  { id: 1, league: "Brasileirão Série A", home: "Flamengo", away: "Fluminense", scoreHome: 2, scoreAway: 1, status: "Finalizado", time: "Hoje" },
  { id: 2, league: "Liga dos Campeões", home: "Real Madrid", away: "Manchester City", scoreHome: 1, scoreAway: 1, status: "Ao Vivo", time: "78'" },
  { id: 3, league: "Campeonato Inglês", home: "Arsenal", away: "Liverpool", scoreHome: 3, scoreAway: 0, status: "Finalizado", time: "Ontem" },
];

const FEDERAL_MOCK = [
  { prize: "1º Prêmio", number: "45892", value: "R$ 500.000" },
  { prize: "2º Prêmio", number: "12349", value: "R$ 27.000" },
  { prize: "3º Prêmio", number: "88401", value: "R$ 24.000" },
  { prize: "4º Prêmio", number: "04932", value: "R$ 19.000" },
  { prize: "5º Prêmio", number: "77015", value: "R$ 18.329" },
];

export default function Resultados() {
  const [filter, setFilter] = useState<'Todos' | 'Futebol' | 'Federal'>('Todos');

  return (
    <div className="pt-12 pb-24 px-6 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant/20">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2 block">Arquivos & Históricos</span>
          <h1 className="text-5xl font-extrabold text-on-surface tracking-tight">Central de Resultados</h1>
          <p className="text-slate-500 mt-4 max-w-xl text-lg">Acompanhe ao vivo os placares do futebol e as últimas extrações da Loteria Federal para checar suas apostas e rifas.</p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-surface-container-low rounded-full shrink-0">
          <button 
            onClick={() => setFilter('Todos')}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all cursor-pointer ${filter === 'Todos' ? 'bg-primary text-on-primary shadow-sm' : 'text-slate-600 hover:bg-white'}`}
          >Todos</button>
          <button 
            onClick={() => setFilter('Futebol')}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all cursor-pointer ${filter === 'Futebol' ? 'bg-primary text-on-primary shadow-sm' : 'text-slate-600 hover:bg-white'}`}
          >Futebol</button>
          <button 
            onClick={() => setFilter('Federal')}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all cursor-pointer ${filter === 'Federal' ? 'bg-primary text-on-primary shadow-sm' : 'text-slate-600 hover:bg-white'}`}
          >Loteria Federal</button>
        </div>
      </header>

      {/* Grid Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Futebol Panel */}
        {(filter === 'Todos' || filter === 'Futebol') && (
          <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-[#f48120]" translate="no" style={{fontVariationSettings: "'FILL' 1"}}>sports_soccer</span> 
              Placar Esportivo
            </h2>
            <div className="space-y-4">
              {FUTEBOL_MOCK.map(match => (
                <div key={match.id} className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10 hover:border-primary/20 transition-colors">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-bold px-2 py-1 bg-surface-container-high rounded text-on-surface-variant uppercase tracking-widest">{match.league}</span>
                    <span className={`text-xs font-bold uppercase flex items-center gap-1 ${match.status === 'Ao Vivo' ? 'text-error animate-pulse' : 'text-slate-400'}`}>
                      {match.status === 'Ao Vivo' && <span className="w-2 h-2 rounded-full bg-error"></span>}
                      {match.status} ({match.time})
                    </span>
                  </div>
                  <div className="flex justify-between items-center px-4">
                    <div className="flex flex-col items-center gap-2 w-1/3">
                      <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center font-bold text-lg">{match.home[0]}</div>
                      <h3 className="font-bold text-sm line-clamp-1">{match.home}</h3>
                    </div>
                    <div className="flex gap-4 items-center">
                      <span className="text-3xl font-extrabold text-on-surface">{match.scoreHome}</span>
                      <span className="text-sm font-black text-slate-300">x</span>
                      <span className="text-3xl font-extrabold text-on-surface">{match.scoreAway}</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 w-1/3">
                      <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center font-bold text-lg">{match.away[0]}</div>
                      <h3 className="font-bold text-sm line-clamp-1">{match.away}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Federal Panel */}
        {(filter === 'Todos' || filter === 'Federal') && (
          <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary" translate="no" style={{fontVariationSettings: "'FILL' 1"}}>account_balance</span> 
              Loteria Federal
            </h2>
            
            <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/10 overflow-hidden">
              <div className="bg-surface-container-high p-6 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg">Concurso 5864</h3>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Sorteado em 12/04/2026</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary" translate="no">verified</span>
                </div>
              </div>
              
              <div className="p-6">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-surface-container-high text-[10px] uppercase tracking-widest text-slate-400">
                      <th className="pb-3 font-bold">Classificação</th>
                      <th className="pb-3 font-bold text-center">Bilhete</th>
                      <th className="pb-3 font-bold text-right">Prêmio Estimado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FEDERAL_MOCK.map((item, idx) => (
                      <tr key={idx} className="border-b border-surface-container-high last:border-0">
                        <td className="py-4">
                          <span className={`inline-flex items-center gap-2 font-bold ${idx === 0 ? 'text-secondary' : 'text-on-surface'}`}>
                            {idx === 0 && <span className="material-symbols-outlined text-sm" translate="no" style={{fontVariationSettings: "'FILL' 1"}}>trophy</span>}
                            {item.prize}
                          </span>
                        </td>
                        <td className="py-4 text-center">
                          <span className="bg-surface-container px-3 py-1.5 rounded-lg font-mono font-bold tracking-widest text-primary-fixed">{item.number}</span>
                        </td>
                        <td className="py-4 text-right font-extrabold text-on-surface">{item.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="bg-surface-container-low p-4 text-center">
                <p className="text-xs text-slate-500">
                  Os sorteios do Bingo e da Rifa Ponderada da nossa plataforma utilizam estas centenas finais para auditar os vencedores com 100% de transparência.
                </p>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Call to Action Banner */}
      <section className="relative overflow-hidden rounded-[2rem] p-10 flex flex-col justify-center items-center text-center bg-primary mt-12 shadow-2xl">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img alt="Aesthetic Background" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1518605368461-1ee06b297b10?auto=format&fit=crop&q=80" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h3 className="text-3xl font-extrabold text-white mb-4">Seus números já saíram?</h3>
          <p className="text-blue-100 mb-8">Nossa plataforma paga as múltiplas de futebol e prêmios da Rifa Ponderada imediatamente no seu saldo após as validações oficiais.</p>
          <button className="px-10 py-4 bg-white text-primary rounded-full font-extrabold hover:scale-105 transition-transform shadow-xl cursor-pointer">
            Criar Nova Aposta Esportiva
          </button>
        </div>
      </section>
    </div>
  );
}
