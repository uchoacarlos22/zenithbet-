import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="w-full mt-20 bg-slate-100 dark:bg-slate-900">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 w-full border-t border-slate-200 dark:border-slate-800 max-w-screen-2xl mx-auto">
        <div className="mb-8 md:mb-0 text-center md:text-left">
          <span className="text-lg font-bold text-slate-900 dark:text-slate-100">Plataforma Loterias</span>
          <p className="font-manrope text-sm text-slate-500 mt-2">© 2026 Plataforma Loterias. Migrado para React.</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-8">
          <Link to="/termos" className="text-slate-500 hover:text-blue-500 transition-colors font-manrope text-sm underline underline-offset-4 opacity-80 hover:opacity-100">Termos de Uso</Link>
          <Link to="/termos" className="text-slate-500 hover:text-blue-500 transition-colors font-manrope text-sm underline underline-offset-4 opacity-80 hover:opacity-100">Privacidade</Link>
          <Link to="/ajuda" className="text-slate-500 hover:text-blue-500 transition-colors font-manrope text-sm underline underline-offset-4 opacity-80 hover:opacity-100">Suporte</Link>
          <Link to="/termos" className="text-slate-500 hover:text-blue-500 transition-colors font-manrope text-sm underline underline-offset-4 opacity-80 hover:opacity-100">Jogo Responsável</Link>
        </nav>
      </div>
    </footer>
  );
}
