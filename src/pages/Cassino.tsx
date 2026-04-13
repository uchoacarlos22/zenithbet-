import { useState } from 'react';
import { useStore } from '../store/useStore';
import { useToastStore } from '../store/useToastStore';

const SYMBOLS = ['🍒', '🍋', '🔔', '💎', '🎰', '🐅'];

export default function Cassino() {
  const placeBet = useStore(state => state.placeBet);
  const addToast = useToastStore(state => state.addToast);
  const [betAmount, setBetAmount] = useState(5);
  const [reels, setReels] = useState<string[]>(['🎰', '🎰', '🎰']);
  const [spinning, setSpinning] = useState(false);
  const [winStatus, setWinStatus] = useState<string | null>(null);

  const spin = () => {
    // Tenta apostar primeiro para garantir saldo
    const success = placeBet({
      game: `Slot Machine (Tigrinho)`,
      amount: betAmount
    });

    if (!success) {
      addToast("Saldo insuficiente para esta aposta!", 'error');
      return;
    }

    setSpinning(true);
    setWinStatus(null);
    setReels(['❓', '❓', '❓']);

    // Mock animation delay
    setTimeout(() => {
      const newReels = [
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
      ];
      setReels(newReels);
      setSpinning(false);
      checkWin(newReels);
    }, 1500);
  };

  const checkWin = (result: string[]) => {
    // Mocking win logic
    if (result[0] === result[1] && result[1] === result[2]) {
      const multiplier = result[0] === '🐅' ? 50 : 10;
      setWinStatus(`JACKPOT! Você multiplicou x${multiplier}! Visite o Perfil para ver o extrato.`);
      // Obs: Precisaríamos rodar uma função 'updateBetStatus' no Zustand para creditar o prêmio em saldo
      // Isso será corrigido na etapa posterior do portfólio.
    } else if (result[0] === result[1] || result[1] === result[2] || result[0] === result[2]) {
      setWinStatus(`Quase! Dois símbolos bateram, mas você não ganhou dessa vez.`);
    } else {
      setWinStatus('Você perdeu. Tente novamente!');
    }
  }

  return (
    <div className="pt-12 pb-24 px-6 max-w-5xl mx-auto space-y-12 text-center">
      <header className="mb-12">
        <span className="inline-block px-4 py-1.5 bg-[#f48120]/10 text-[#f48120] rounded-full text-[0.7rem] uppercase tracking-widest font-bold mb-4">Mundo das Roletas</span>
        <h1 className="text-5xl font-extrabold tracking-tighter mb-4 text-on-surface">Fortune <span className="text-[#f48120]">Slots</span></h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">Multiplique suas chances em segundos com as nossas roletas eletrônicas. Alinhe três símbolos iguais para prêmios inacreditáveis.</p>
      </header>

      {/* Jukebox/Machine Container */}
      <section className="bg-surface-container-highest p-4 md:p-10 rounded-[3rem] shadow-2xl relative overflow-hidden mx-auto max-w-3xl border-b-8 border-surface-container-high">
        {/* Lights */}
        <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-error via-tertiary to-secondary animate-pulse"></div>
        
        {/* Slot Grid */}
        <div className="bg-surface-container-lowest p-8 rounded-3xl grid grid-cols-3 gap-6 shadow-inner relative z-10 mb-10">
          {reels.map((symbol, idx) => (
            <div key={idx} className={`aspect-square bg-surface-container flex items-center justify-center rounded-2xl text-6xl shadow-inner border border-outline-variant/30 ${spinning ? 'animate-bounce blur-sm scale-95' : 'transition-all duration-500 ease-out'}`}>
              {symbol}
            </div>
          ))}
        </div>

        {/* Win Highlight */}
        {winStatus && (
           <div className={`p-4 rounded-xl mb-8 font-bold ${winStatus.includes('JACKPOT') ? 'bg-tertiary text-on-tertiary shadow-[0_0_30px_rgba(255,193,7,0.5)] animate-bounce' : 'bg-surface-container-low text-on-surface-variant'}`}>
             {winStatus}
           </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-col md:flex-rowjustify-center items-center gap-6">
          <div className="flex items-center gap-4 bg-surface-container-lowest py-2 px-4 rounded-full shadow-sm">
            <span className="text-xs font-bold uppercase text-slate-500 tracking-widest">Valor:</span>
            <button onClick={() => setBetAmount(5)} className={`w-10 h-10 rounded-full font-bold cursor-pointer ${betAmount === 5 ? 'bg-[#f48120] text-white shadow-lg' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'}`}>$5</button>
            <button onClick={() => setBetAmount(10)} className={`w-10 h-10 rounded-full font-bold cursor-pointer ${betAmount === 10 ? 'bg-[#f48120] text-white shadow-lg' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'}`}>$10</button>
            <button onClick={() => setBetAmount(50)} className={`w-10 h-10 rounded-full font-bold cursor-pointer ${betAmount === 50 ? 'bg-[#f48120] text-white shadow-lg' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'}`}>$50</button>
          </div>

          <button 
            onClick={spin}
            disabled={spinning}
            className="w-full md:w-auto px-16 py-6 bg-gradient-to-r from-[#f48120] to-[#d46100] text-white rounded-full font-black text-2xl uppercase tracking-wider shadow-[0_10px_0_#943f00] hover:translate-y-1 hover:shadow-[0_5px_0_#943f00] active:translate-y-3 active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {spinning ? 'Girando...' : 'GIRAR'}
          </button>
        </div>
      </section>
    </div>
  )
}
