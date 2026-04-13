import { useStore } from '../store/useStore';
import { useState } from 'react';

export default function Perfil() {
  const [activeTab, setActiveTab] = useState('dados');
  const balance = useStore(state => state.balance);
  const bets = useStore(state => state.bets);
  const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div className="pt-8 pb-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Sidebar Navigation */}
      <aside className="lg:col-span-3 space-y-6">
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm text-center">
          <div className="relative w-24 h-24 mx-auto mb-4">
            <img alt="User avatar" className="w-full h-full rounded-full object-cover border-4 border-surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5RpE8OSzg2pUXeF2NhvLIuJl_qdFCVp5jH1QMagYLWs_PPkMb4mpT-kwyFdbBeca-eyiL7RR_4ZqHZc0C3Q5E1epKerzdJYuvUepOPDTo7gvZ1s2587uAa1mZS0AnZMw7MrgwbKPOOCJZveTO0VeG9WnNrHmxYKMRn8EQOYMTRAh5EU6G6K5yEnLQRP44zuiV6T6T9H8g18a2S86ILEMaoN_iYa3Dn_tmuJhRYK8sDSTPt8FY8XZ4OhfKUk0VeyMP7ByBhaTjGQ" />
            <div className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full border-2 border-surface flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-on-primary text-sm" translate="no">edit</span>
            </div>
          </div>
          <h2 className="text-xl font-bold">Ricardo Silva</h2>
          <p className="text-sm text-on-surface-variant mb-6">Membro VIP Diamante</p>
          <div className="p-4 bg-tertiary/10 rounded-xl">
            <span className="block text-xs font-label uppercase tracking-widest text-tertiary mb-1">Saldo Disponível</span>
            <span className="block text-2xl font-extrabold text-on-surface">{formatter.format(balance)}</span>
          </div>
        </div>

        <nav className="bg-surface-container-lowest rounded-2xl shadow-sm overflow-hidden">
          <ul className="flex flex-col">
            <li>
              <button onClick={() => setActiveTab('dados')} className={`w-full flex items-center gap-4 p-4 transition-colors font-bold border-l-4 cursor-pointer ${activeTab === 'dados' ? 'bg-surface-container-low text-primary border-primary' : 'hover:bg-surface-container-low text-on-surface border-transparent'}`}>
                <span className="material-symbols-outlined" translate="no">person</span>
                Dados Pessoais
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('historico')} className={`w-full flex items-center justify-between p-4 transition-colors font-medium border-l-4 cursor-pointer ${activeTab === 'historico' ? 'bg-surface-container-low text-primary border-primary font-bold' : 'hover:bg-surface-container-low text-on-surface-variant border-transparent'}`}>
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined" translate="no">history</span>
                  Histórico de Apostas
                </div>
                <span className="bg-primary px-2 py-0.5 rounded-full text-[10px] text-on-primary font-bold">{bets.length} {activeTab !== 'historico' && 'novas'}</span>
              </button>
            </li>
            <li>
              <a className="flex items-center gap-4 p-4 hover:bg-surface-container-low transition-colors text-on-surface-variant font-medium border-l-4 border-transparent hover:border-outline-variant" href="#">
                <span className="material-symbols-outlined" translate="no">payments</span>
                Depósitos e Saques
              </a>
            </li>
            <li>
              <a className="flex items-center gap-4 p-4 hover:bg-surface-container-low transition-colors text-on-surface-variant font-medium border-l-4 border-transparent hover:border-outline-variant" href="#">
                <span className="material-symbols-outlined" translate="no">security</span>
                Senha e Segurança
              </a>
            </li>
            <li>
              <a className="flex items-center gap-4 p-4 hover:bg-surface-container-low transition-colors text-on-surface-variant font-medium border-l-4 border-transparent hover:border-outline-variant" href="#">
                <span className="material-symbols-outlined" translate="no">notifications</span>
                Notificações
              </a>
            </li>
            <li>
              <a className="flex items-center gap-4 p-4 hover:bg-error-container text-error transition-colors font-medium border-l-4 border-transparent" href="#">
                <span className="material-symbols-outlined" translate="no">logout</span>
                Sair
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="lg:col-span-9 space-y-8">
        {activeTab === 'dados' ? (
          <section className="bg-surface-container-lowest p-8 md:p-12 rounded-3xl shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Dados Pessoais</h1>
                <p className="text-on-surface-variant">Gerencie suas informações cadastrais e preferências de comunicação.</p>
              </div>
              <span className="px-4 py-2 bg-secondary/10 text-secondary font-bold text-xs uppercase tracking-widest rounded-full flex items-center gap-2">
                <span className="material-symbols-outlined text-sm" translate="no">check_circle</span> Conta Verificada
              </span>
            </div>

            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-label uppercase text-slate-500">Nome Completo</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" translate="no">person</span>
                    <input className="w-full pl-12 pr-4 py-4 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" defaultValue="Ricardo Almeida da Silva" type="text" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-label uppercase text-slate-500">CPF</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" translate="no">badge</span>
                    <input className="w-full pl-12 pr-4 py-4 rounded-xl bg-surface-container opacity-60 border border-outline-variant/30 text-on-surface cursor-not-allowed" defaultValue="***.456.789-**" disabled type="text" />
                  </div>
                  <p className="text-xs text-error/80 font-medium">* O CPF não pode ser alterado após o cadastro.</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-label uppercase text-slate-500">E-mail</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" translate="no">mail</span>
                    <input className="w-full pl-12 pr-4 py-4 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" defaultValue="ricardo.silva@email.com" type="email" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-label uppercase text-slate-500">Celular</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" translate="no">smartphone</span>
                    <input className="w-full pl-12 pr-4 py-4 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" defaultValue="(11) 98765-4321" type="tel" />
                  </div>
                </div>
              </div>

              <div className="h-px bg-surface-container-high w-full"></div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold">Endereço</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-label uppercase text-slate-500">CEP</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" translate="no">my_location</span>
                      <input className="w-full pl-12 pr-4 py-4 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" defaultValue="01310-100" type="text" />
                    </div>
                  </div>
                  <div className="md-col-span-2 space-y-2">
                    <label className="text-sm font-label uppercase text-slate-500">Endereço Completo</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" translate="no">home</span>
                      <input className="w-full pl-12 pr-4 py-4 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" defaultValue="Av. Paulista, 1578" type="text" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold hover:bg-primary-container hover:-translate-y-0.5 transition-all active:scale-95 shadow-lg shadow-primary/20 cursor-pointer" type="button">
                  Salvar Alterações
                </button>
              </div>
            </form>
          </section>
        ) : (
          <section className="bg-surface-container-lowest p-8 md:p-12 rounded-3xl shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl font-bold mb-2">Histórico de Apostas</h1>
            <p className="text-on-surface-variant mb-8">Acompanhe todos os seus extratos, placares e bilhetes adquiridos.</p>
            
            {bets.length === 0 ? (
              <div className="text-center py-20 bg-surface-container-low rounded-2xl">
                 <p className="text-slate-500">Nenhuma aposta ou bilhete adquirido recentemente.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bets.map(bet => (
                   <div key={bet.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-surface-container hover:bg-surface-container-high transition-colors rounded-2xl gap-4 border border-outline-variant/10">
                     <div>
                       <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{new Date(bet.date).toLocaleString()}</span>
                       <h3 className="font-bold text-lg text-on-surface my-1">{bet.game}</h3>
                       {bet.numbers && <p className="text-sm font-mono text-tertiary-fixed font-bold bg-tertiary/10 inline-block px-2 py-1 rounded">{bet.numbers.join(', ')}</p>}
                       <p className="text-xs text-slate-400 mt-2">ID do Bilhete: #{bet.id.toUpperCase()}</p>
                     </div>
                     <div className="flex flex-col sm:items-end p-4 bg-surface-container-lowest rounded-xl min-w-[200px]">
                       <span className={`px-4 py-1 text-[10px] uppercase tracking-widest font-black rounded-sm mb-3 ${bet.status === 'GANHO' ? 'bg-secondary text-on-secondary shadow-[0_0_15px_rgba(76,175,80,0.4)]' : bet.status === 'PERDIDO' ? 'bg-error text-on-error' : 'bg-primary text-on-primary'}`}>
                         {bet.status}
                       </span>
                       <span className="font-extrabold text-lg text-on-surface">
                         Aposta: {formatter.format(bet.amount)}
                       </span>
                       {bet.prize && <span className="text-sm text-secondary font-bold mt-1">Ganhos: +{formatter.format(bet.prize)}</span>}
                     </div>
                   </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Security Banner */}
        <section className="bg-surface-container-high p-8 rounded-3xl flex flex-col sm:flex-row items-center gap-6 justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center text-on-surface shadow-sm shrink-0">
              <span className="material-symbols-outlined" translate="no">lock</span>
            </div>
            <div>
              <h4 className="font-bold">Autenticação em Dois Fatores (2FA)</h4>
              <p className="text-sm text-on-surface-variant">Adicione uma camada extra de segurança à sua conta.</p>
            </div>
          </div>
          <button className="whitespace-nowrap bg-surface text-on-surface px-6 py-3 rounded-full font-bold border border-outline-variant/20 hover:bg-surface-container-lowest transition-colors cursor-pointer shrink-0">Configurar 2FA</button>
        </section>
      </main>
    </div>
  );
}
