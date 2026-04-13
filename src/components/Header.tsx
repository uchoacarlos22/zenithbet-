import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';

export function Header() {
  const balance = useStore(state => state.balance);
  const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <header className="bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md docked full-width top-0 z-50 sticky">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-bold tracking-tight text-blue-900 dark:text-blue-100">
            Plataforma Loterias
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/cassino" className="text-blue-700 dark:text-blue-400 border-b-2 border-transparent hover:border-blue-400 pb-1 font-semibold text-[0.75rem] uppercase tracking-wider transition-colors">
              Cassino & Slots
            </Link>
            <Link to="/bingo" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 pb-1 border-b-2 border-transparent transition-colors text-[0.75rem] uppercase tracking-wider">
              Bingo Multiplayer
            </Link>
            <Link to="/rifa" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 pb-1 border-b-2 border-transparent transition-colors text-[0.75rem] uppercase tracking-wider">
              Rifa Ponderada
            </Link>
            <Link to="/futebol" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 pb-1 border-b-2 border-transparent transition-colors text-[0.75rem] uppercase tracking-wider">
              Futebol & Esportes
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-full shadow-sm border border-slate-200/50">
            <span className="material-symbols-outlined text-primary" translate="no">wallet</span>
            <span className="font-bold text-on-surface">{formatter.format(balance)}</span>
          </div>
          <button className="p-2 rounded-full hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all duration-300 cursor-pointer">
            <span className="material-symbols-outlined" translate="no">notifications</span>
          </button>
          <Link to="/perfil" className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-highest ring-2 ring-primary/20 block cursor-pointer">
            <img 
              alt="User profile and balance" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxs03CFADDDwT8BhmrBLe4snboG6O8mPui9u_u0HLpn82vQs7X4JmAnPlImukO7ZMsl-4rP2ahbl4bGKncw7x60CKvpUkUyJ45hQ4CO06MWSYydC313AYH-T3tCfXi5ONDM-3rFOpGF-Us80AypEbToZEJ-dcrXqMkWmz0xH1yLjLOh3ib9cnkGhsgfEldKLLRg09t2GE0h9JC1ApUYaSPuH033H48BQlrg-9rkOK6HmXn9M2i5OwYQO3ojF6fMLj7jod3ols6MA" 
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
