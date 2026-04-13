import { Link, useLocation } from 'react-router-dom';

export function BottomNav() {
  const location = useLocation();

  const links = [
    { name: 'Início', path: '/', icon: 'home' },
    { name: 'Cassino', path: '/cassino', icon: 'casino' },
    { name: 'Futebol', path: '/futebol', icon: 'sports_soccer' },
    { name: 'Resultados', path: '/resultados', icon: 'leaderboard' },
    { name: 'Perfil', path: '/perfil', icon: 'person' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest/90 backdrop-blur-xl border-t border-outline-variant/20 flex justify-around items-center p-3 pb-safe z-[90] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
      {links.map((link) => {
        const isActive = location.pathname === link.path;
        return (
          <Link 
            key={link.path} 
            to={link.path} 
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-primary scale-110' : 'text-on-surface-variant hover:text-primary'}`}
          >
            <span 
              className={`material-symbols-outlined text-2xl transition-all ${isActive ? 'drop-shadow-md' : ''}`} 
              translate="no" 
              style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              {link.icon}
            </span>
            <span className={`text-[9px] uppercase font-bold tracking-wider ${isActive ? 'opacity-100' : 'opacity-70'}`}>
              {link.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
