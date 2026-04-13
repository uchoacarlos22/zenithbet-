export default function Ajuda() {
  return (
    <div className="pt-12 pb-20">
      <section className="max-w-5xl mx-auto px-6 py-12 text-center">
        <h1 className="text-5xl font-extrabold tracking-tighter text-on-surface mb-4">Como podemos ajudar?</h1>
        <p className="text-on-surface-variant text-lg mb-10">Pesquise por tópicos ou navegue pelas categorias abaixo para encontrar respostas rápidas.</p>
        <div className="relative max-w-2xl mx-auto">
          <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-primary text-3xl" translate="no">search</span>
          <input className="w-full pl-16 pr-6 py-6 rounded-2xl bg-surface-container-lowest border-none shadow-sm focus:ring-2 focus:ring-primary text-lg placeholder:text-outline outline-none" placeholder="Digite sua dúvida (ex: como sacar meu prêmio)" type="text" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl transition-all hover:bg-primary-fixed-dim group cursor-pointer">
            <div className="flex items-start justify-between mb-8">
              <div className="bg-primary-fixed p-4 rounded-xl">
                <span className="material-symbols-outlined text-primary text-3xl" translate="no">account_circle</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:text-primary" translate="no">arrow_outward</span>
            </div>
            <h3 className="text-2xl font-bold mb-3">Minha Conta</h3>
            <p className="text-on-surface-variant mb-6">Gestão de perfil, alteração de senha e verificação de identidade.</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm font-medium text-primary"><span className="material-symbols-outlined text-sm" translate="no">description</span> Como redefinir senha?</li>
              <li className="flex items-center gap-2 text-sm font-medium text-primary"><span className="material-symbols-outlined text-sm" translate="no">description</span> Validar documentos</li>
            </ul>
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-xl transition-all hover:bg-primary-fixed-dim group cursor-pointer">
            <div className="bg-tertiary-fixed p-4 rounded-xl w-fit mb-8">
              <span className="material-symbols-outlined text-tertiary text-3xl" translate="no">payments</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Pagamentos</h3>
            <p className="text-sm text-on-surface-variant mb-4">Depósitos, saques e métodos aceitos.</p>
            <span className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1 group-hover:gap-3 transition-all">Ver todos <span className="material-symbols-outlined text-sm" translate="no">chevron_right</span></span>
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-xl transition-all hover:bg-primary-fixed-dim group cursor-pointer">
            <div className="bg-secondary-fixed p-4 rounded-xl w-fit mb-8">
              <span className="material-symbols-outlined text-secondary text-3xl" translate="no">sports_esports</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Como Jogar</h3>
            <p className="text-sm text-on-surface-variant mb-4">Regras de loterias, bingo e rifas.</p>
            <span className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1 group-hover:gap-3 transition-all">Ver todos <span className="material-symbols-outlined text-sm" translate="no">chevron_right</span></span>
          </div>

          <div className="md:col-span-4 bg-surface-container-high p-10 rounded-xl flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
            <div className="flex-1 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest text-secondary font-bold text-xs mb-4">
                <span className="material-symbols-outlined text-xs" translate="no">verified_user</span> Jogo Responsável
              </div>
              <h2 className="text-3xl font-bold mb-4">Segurança e Privacidade</h2>
              <p className="text-on-surface-variant max-w-md mb-8">Nossa prioridade é manter seus dados seguros. Saiba como protegemos sua conta e as diretrizes de privacidade.</p>
              <button className="bg-on-surface text-surface px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity cursor-pointer">Central de Segurança</button>
            </div>
            <div className="w-full md:w-1/3 aspect-video rounded-2xl overflow-hidden shadow-2xl z-10 bg-slate-200">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf54O9S7cC7OBYXKAENMzb_y1Sd0P8r_uw4UidtHqwjVtgL2Y6pYA0U0SWfnDyOAXYzOMWt1auITi1mmsokkggW7qHfqmuLUc2riQwIai0kdA3L4ow1BTz3VjP6cfFCxQHM_RhSf_05c7ngqcyDg58B1v6uCC0a3ZcdP-aPC8yPp9sx4jsSLwsOElVEZcSM4XBW-H-vDYsdeEXsHXFjTr6U1fBZlVFFFaNZCSeHutrPonSyLR8nIk3gbCbT53QkDzBtGrzFKdONg" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">Ainda precisa de ajuda?</h2>
          <p className="text-on-surface-variant">Nossa equipe está disponível 24/7 para te atender.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col items-center p-10 bg-surface-container-lowest rounded-3xl text-center border-2 border-transparent hover:border-primary transition-all cursor-pointer">
            <div className="w-16 h-16 bg-primary-fixed rounded-2xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-3xl" translate="no">forum</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">Chat ao vivo</h3>
            <p className="text-on-surface-variant mb-8 text-sm">Tempo de resposta médio: 2 minutos</p>
            <button className="w-full py-4 bg-primary text-on-primary rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">Iniciar Conversa</button>
          </div>
          <div className="flex flex-col items-center p-10 bg-surface-container-lowest rounded-3xl text-center border-2 border-transparent hover:border-primary transition-all cursor-pointer">
            <div className="w-16 h-16 bg-surface-container-high rounded-2xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-on-surface text-3xl" translate="no">mail</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">E-mail</h3>
            <p className="text-on-surface-variant mb-8 text-sm">Respondemos em até 24 horas úteis</p>
            <button className="w-full py-4 bg-surface-container-high text-on-surface rounded-full font-bold hover:bg-surface-container-highest transition-colors">Enviar E-mail</button>
          </div>
        </div>
      </section>
    </div>
  );
}
