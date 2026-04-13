import { useState, useEffect } from 'react';
import { generateBingoCard } from '../utils/randomizers';
import { useStore } from '../store/useStore';
import { useToastStore } from '../store/useToastStore';

export default function Bingo() {
  const [card, setCard] = useState<(number | 'STAR')[]>([]);
  const [calledNumbers, setCalledNumbers] = useState<number[]>([]);
  const placeBet = useStore(state => state.placeBet);
  const addToast = useToastStore(state => state.addToast);
  
  useEffect(() => {
    setCard(generateBingoCard());
    // Simulate placing a bet for entering the Bingo room
    // Normally you'd prompt the user, but we will assume they bought a card for R$ 2.50
  }, []);

  const drawNumber = () => {
    const available = Array.from({length: 75}, (_, i) => i + 1).filter(n => !calledNumbers.includes(n));
    if (available.length === 0) return;
    const drawn = available[Math.floor(Math.random() * available.length)];
    setCalledNumbers(prev => [...prev, drawn]);
  };

  const buyNewCard = () => {
    const success = placeBet({
      game: `Bingo Multiplayer (Cartela Nova)`,
      amount: 2.50
    });
    if(success) {
      setCard(generateBingoCard());
      setCalledNumbers([]);
      addToast("Parabéns! Nova cartela gerada com sucesso.", "success");
    } else {
      addToast("Saldo Insuficiente para comprar uma nova cartela!", "error");
    }
  }

  // Determine if BINGO achieved (in reality requires lines/cols check, but we are keeping it visually simple)
  // Check if at least 10 numbers have been marked on the card as a fake metric
  const markedPoints = card.filter(cell => cell === 'STAR' || (typeof cell === 'number' && calledNumbers.includes(cell)));
  const won = markedPoints.length >= 15; // Just theoretical fake logic to make WINNER active

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-24">
      {/* Sidebar: Active Players */}
      <aside className="lg:col-span-3 space-y-6 order-2 lg:order-1">
        <div className="bg-surface-container-low p-6 rounded-xl space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-label-md font-bold uppercase tracking-wider text-slate-500">Jogadores Ativos</h2>
            <span className="bg-secondary/10 text-secondary text-xs px-2 py-1 rounded-full font-bold">42 online</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-2 bg-surface-container-lowest rounded-lg">
              <img alt="User Avatar" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNzwIp6z-D5or4-sasp3Ym_8gUvbKaU7AI_h9CvYmbOA7jGp4ckD6V6j2rRkIMmPT7wKNt1HAWF-0j3DZdJSNzRRYz3IQlPrZtjWdStoqBu7QNNbQSZrCvJhK_kD_CYfmgYw93-MMs5xE0YoW76FK4dkrR4yngJhrCQhvw26U2cUYqo7DcRyvyGZ6d2sk42r1DU81AjVPvuRwUEuSyIKH-sj6dho6c99o5_-x2D-dj4Rcq7cJb9eAzoBbZ8ok6vOxX2U8-Kz6MPQ"/>
              <div className="flex-1">
                <p className="text-sm font-semibold">Ricardo M.</p>
                <p className="text-[0.65rem] text-slate-400 uppercase">Cartelas: 04</p>
              </div>
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
            </div>
            <div className="flex items-center gap-3 p-2 bg-surface-container-lowest rounded-lg">
              <img alt="User Avatar" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6saNBNpaZf9_zQPpg1ZAnn4Svt9VGJ4So_apO3WvS7JPFSq4CWv1jiblZHgaQ6oLIEIuxAvg-__x-FBa7qJVBrANncsLGKHzWNPyjrbUxOOleOv4B1hPbJprxTFcAlAQ8PPp-1VQor2jekOOrSfuXfhYSqBSLhaxH076CZVIfaNffbybyofOWaIQpZXjmXnZC_3lgI7jm0SsrOkuhAelKyVplQE9O-etqCPU2dRnN0p4G1fkHyDwzuAht0ntAHeNy8pHWABWrrg"/>
              <div className="flex-1">
                <p className="text-sm font-semibold">Ana Paula</p>
                <p className="text-[0.65rem] text-slate-400 uppercase">Cartelas: 12</p>
              </div>
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
            </div>
          </div>
          <button className="w-full text-center py-2 text-primary font-bold text-sm hover:underline underline-offset-4 cursor-pointer">Ver todos</button>
        </div>
        
        <div className="bg-surface-container p-6 rounded-xl relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-label-md font-bold uppercase tracking-wider text-slate-500 mb-1">Próximo Jackpot</p>
            <p className="text-3xl font-extrabold text-primary">R$ 15.000</p>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
            <span className="material-symbols-outlined text-8xl" translate="no" style={{fontVariationSettings: "'FILL' 1"}}>trophy</span>
          </div>
        </div>
      </aside>

      {/* Main Game Area */}
      <section className="lg:col-span-9 space-y-8 order-1 lg:order-2">
        {/* Status & Action Bar */}
        <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <span className="text-label-md font-bold uppercase tracking-widest text-secondary block mb-2">Rodada em Andamento</span>
            <h1 className="text-4xl font-extrabold text-on-surface tracking-tight">Bingo das Estrelas</h1>
            <p className="text-slate-500 font-medium">Auditado via Loteria Federal | Chamada n° {calledNumbers.length}</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <button onClick={drawNumber} className="bg-secondary hover:bg-on-secondary-container text-white px-10 py-5 rounded-full text-xl font-bold transition-all shadow-lg hover:shadow-secondary/20 flex items-center gap-3 active:scale-95 cursor-pointer">
              <span className="material-symbols-outlined text-3xl" translate="no">casino</span> Sortear
            </button>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              {calledNumbers.length === 75 ? "BINGO ENCERRADO" : "Aguardando novo número..."}
            </p>
          </div>
        </div>

        {/* Last Called Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-surface-container-low p-6 rounded-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-label-md font-bold uppercase tracking-wider text-slate-500">Números Chamados</h3>
              <button 
                onClick={buyNewCard} 
                className="text-xs bg-primary/10 text-primary px-3 py-1 font-bold rounded-full hover:bg-primary hover:text-white transition-colors cursor-pointer"
              >
                Comprar Cartela (R$ 2,50)
              </button>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {calledNumbers.slice(Math.max(calledNumbers.length - 6, 0), calledNumbers.length - 1).map(n => (
                <span key={n} className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface font-bold text-sm">{n}</span>
              ))}
              
              {calledNumbers.length > 0 ? (
                 <span className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary text-white font-bold text-sm ring-4 ring-secondary/20 scale-110 shadow-lg">
                   {calledNumbers[calledNumbers.length - 1]}
                 </span>
              ) : (
                <span className="w-10 h-10 flex items-center justify-center rounded-full border border-dashed border-slate-300 text-slate-300 font-bold text-sm">--</span>
              )}
            </div>
          </div>
          <div className={`p-6 rounded-xl flex flex-col items-center justify-center text-center relative overflow-hidden transition-all duration-500 ${won ? 'bg-secondary/10 border-2 border-secondary' : 'bg-primary/5 border-2 border-primary/20'}`}>
            {won && <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 to-transparent opacity-50 pulse-animation"></div>}
            {!won && <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-50"></div>}
            
            <span className={`material-symbols-outlined text-4xl mb-2 ${won ? 'text-secondary animate-bounce' : 'text-primary'}`} translate="no" style={{fontVariationSettings: "'FILL' 1"}}>stars</span>
            <h4 className={`${won ? 'text-secondary' : 'text-primary'} font-extrabold text-2xl tracking-tighter`}>WINNER!</h4>
            <p className={`text-[0.7rem] uppercase font-bold tracking-widest ${won ? 'text-secondary font-black' : 'text-primary/60'}`}>
              {won ? 'GRITE BINGO AQUI!' : 'Esperando Grito...'}
            </p>
          </div>
        </div>

        {/* 5x5 Bingo Grid Card */}
        <div className="space-y-4 max-w-md mx-auto lg:mx-0">
          <div className="flex justify-between items-end">
            <h2 className="text-2xl font-bold tracking-tight">Sua Cartela</h2>
            <div className="flex gap-4">
               <span className="text-sm font-bold text-slate-400">ID: #{Math.floor(Math.random()*9000)+1000}-X</span>
            </div>
          </div>
          <div className="bg-surface-container-high p-4 sm:p-8 rounded-2xl shadow-inner">
            <div className="grid grid-cols-5 gap-2 sm:gap-4">
              <div className="text-center font-black text-sm sm:text-base text-primary/40 pb-2">B</div>
              <div className="text-center font-black text-sm sm:text-base text-primary/40 pb-2">I</div>
              <div className="text-center font-black text-sm sm:text-base text-primary/40 pb-2">N</div>
              <div className="text-center font-black text-sm sm:text-base text-primary/40 pb-2">G</div>
              <div className="text-center font-black text-sm sm:text-base text-primary/40 pb-2">O</div>

              {card.map((cell, idx) => {
                const isMarked = cell === 'STAR' || (typeof cell === 'number' && calledNumbers.includes(cell));
                return (
                  <div key={idx} className={`aspect-square flex items-center justify-center rounded-lg text-base sm:text-lg font-bold shadow-sm transition-all duration-300 ${isMarked ? 'bg-secondary text-on-secondary scale-105 shadow-md shadow-secondary/30' : 'bg-surface-container-lowest hover:bg-primary-fixed cursor-pointer text-on-surface'}`}>
                    {cell === 'STAR' ? <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>star</span> : cell}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
