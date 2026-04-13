import { useStore } from '../store/useStore';
import { useToastStore } from '../store/useToastStore';

const TODAY_MATCHES = [
  {
    id: 'match-1',
    league: 'Brasileirão Série A',
    home: 'Flamengo',
    away: 'Fluminense',
    odds: { home: 1.85, draw: 3.20, away: 4.10 },
    time: 'Hoje, 16:00',
    status: 'Em Breve'
  },
  {
    id: 'match-2',
    league: 'Liga dos Campeões',
    home: 'Real Madrid',
    away: 'Manchester City',
    odds: { home: 2.10, draw: 3.50, away: 2.80 },
    time: 'Hoje, 19:30',
    status: 'Em Breve'
  },
  {
    id: 'match-3',
    league: 'Campeonato Inglês',
    home: 'Arsenal',
    away: 'Liverpool',
    odds: { home: 2.50, draw: 3.10, away: 2.65 },
    time: 'Amanhã, 14:00',
    status: 'Em Breve'
  }
];

export default function Futebol() {
  const placeBet = useStore(state => state.placeBet);
  const addToast = useToastStore(state => state.addToast);

  const handleBet = (matchId: string, team: string, odd: number) => {
    const success = placeBet({
      game: `Futebol [${matchId}]: ${team} (Odd: ${odd})`,
      amount: 10 // Aposta fixa de 10 reais para simplificar
    });
    if (success) {
      addToast(`Aposta de R$ 10 efetuada no ${team}! Boa sorte.`, 'success');
    } else {
      addToast('Saldo Insuficiente! Por favor recarregue a carteira.', 'error');
    }
  };

  return (
    <div className="pt-12 pb-24 px-6 max-w-7xl mx-auto space-y-12">
      <header className="bg-surface-container-highest p-12 rounded-[2rem] flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="flex-1 z-10">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[0.7rem] uppercase tracking-widest font-bold mb-6">Sportsbook Premium</span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-on-surface">Palpites & <span className="text-primary">Futebol</span></h1>
          <p className="text-slate-600 max-w-2xl text-lg font-body leading-relaxed mb-8">As melhores odds do mercado. Aposte nos maiores campeonatos mundiais e acompanhe os seus lucros em tempo real.</p>
          <div className="flex gap-4">
            <span className="px-6 py-2 bg-on-surface text-surface rounded-full font-bold text-sm">Futebol</span>
            <span className="px-6 py-2 bg-surface-container text-on-surface-variant rounded-full font-bold text-sm">Basquete</span>
            <span className="px-6 py-2 bg-surface-container text-on-surface-variant rounded-full font-bold text-sm">Tênis</span>
          </div>
        </div>
        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -top-10 -left-10 w-48 h-48 bg-secondary/10 rounded-full blur-2xl"></div>
        <img alt="Football Stadium Layout" className="hidden md:block relative z-10 w-80 rotate-6 rounded-2xl shadow-xl" src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&q=80&w=800&ixlib=rb-4.0.3" />
      </header>

      <section className="space-y-6">
        <div className="flex justify-between items-center border-b border-surface-container-highest pb-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary" translate="no">sports_soccer</span> Jogos em Destaque
          </h2>
          <span className="text-sm font-bold text-primary hover:underline cursor-pointer">Ver todos os jogos</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TODAY_MATCHES.map(match => (
            <div key={match.id} className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/20 hover:border-primary/30 transition-colors flex flex-col h-full">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold px-2 py-1 bg-surface-container text-on-surface-variant uppercase tracking-widest rounded-md">{match.league}</span>
                <span className="text-xs font-bold text-primary flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs" translate="no">schedule</span> {match.time}
                </span>
              </div>

              <div className="flex justify-between items-center mb-8 px-4">
                <div className="flex flex-col items-center gap-2 text-center w-1/3">
                  <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center font-bold text-lg">{match.home[0]}</div>
                  <h3 className="font-bold text-sm line-clamp-1">{match.home}</h3>
                </div>
                <div className="text-sm font-black text-slate-300">VS</div>
                <div className="flex flex-col items-center gap-2 text-center w-1/3">
                  <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center font-bold text-lg">{match.away[0]}</div>
                  <h3 className="font-bold text-sm line-clamp-1">{match.away}</h3>
                </div>
              </div>

              <div className="mt-auto bg-surface-container-low p-2 rounded-2xl grid grid-cols-3 gap-2">
                <button 
                  onClick={() => handleBet(match.id, match.home, match.odds.home)}
                  className="flex flex-col items-center py-2 bg-surface-container-lowest hover:bg-primary hover:text-white rounded-xl transition-colors cursor-pointer group"
                >
                  <span className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-primary-fixed">1</span>
                  <span className="font-extrabold text-sm">{match.odds.home.toFixed(2)}</span>
                </button>
                <button 
                  onClick={() => handleBet(match.id, 'Empate', match.odds.draw)}
                  className="flex flex-col items-center py-2 bg-surface-container-lowest hover:bg-primary hover:text-white rounded-xl transition-colors cursor-pointer group"
                >
                  <span className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-primary-fixed">X</span>
                  <span className="font-extrabold text-sm">{match.odds.draw.toFixed(2)}</span>
                </button>
                <button 
                  onClick={() => handleBet(match.id, match.away, match.odds.away)}
                  className="flex flex-col items-center py-2 bg-surface-container-lowest hover:bg-primary hover:text-white rounded-xl transition-colors cursor-pointer group"
                >
                  <span className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-primary-fixed">2</span>
                  <span className="font-extrabold text-sm">{match.odds.away.toFixed(2)}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary text-white p-10 md:p-14 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518605368461-1ee06b297b10?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        <div className="relative z-10 max-w-xl">
          <h2 className="text-3xl font-extrabold mb-4">Crie suas Múltiplas</h2>
          <p className="text-secondary-fixed opacity-90 mb-6">Combine vários jogos em uma única aposta e multiplique suas odds. Receba um bônus de 15% em múltiplas com mais de 3 seleções!</p>
          <button className="bg-white text-secondary px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg cursor-pointer">Montar Aposta Múltipla</button>
        </div>
      </section>
    </div>
  );
}
