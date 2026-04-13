export default function Termos() {
  return (
    <div className="pt-20 pb-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
      <aside className="hidden lg:block lg:col-span-3">
        <nav className="sticky top-32 space-y-2">
          <div className="p-6 bg-surface-container-low rounded-xl mb-6">
            <h4 className="text-xs font-label uppercase tracking-widest text-outline mb-4">Sumário</h4>
            <ul className="space-y-4">
              <li><a className="text-sm font-semibold text-primary block" href="#termos">Termos de Uso</a></li>
              <li><a className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors block" href="#privacidade">Política de Privacidade</a></li>
              <li><a className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors block" href="#responsavel">Jogo Responsável</a></li>
              <li><a className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors block" href="#seguranca">Certificações e Segurança</a></li>
            </ul>
          </div>
          <div className="p-6 bg-secondary-container/30 rounded-xl">
            <span className="material-symbols-outlined text-secondary block mb-2" translate="no">verified_user</span>
            <p className="text-xs font-medium text-on-secondary-container">Operação Certificada sob as normas de segurança internacional.</p>
          </div>
        </nav>
      </aside>

      <article className="lg:col-span-9 space-y-20">
        <section className="space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-on-surface leading-tight">
            Diretrizes de Confiança & <span className="text-primary">Entretenimento Ético</span>.
          </h1>
          <p className="text-xl text-on-surface-variant leading-relaxed max-w-2xl">A Plataforma Loterias está comprometida com a transparência total. Leia atentamente as regras que regem nossa comunidade e as ferramentas de proteção ao jogador.</p>
          <div className="flex items-center gap-4 py-4">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full border-2 border-surface bg-slate-200 flex items-center justify-center text-[10px] font-bold">18+</div>
              <div className="w-10 h-10 rounded-full border-2 border-surface bg-secondary text-white flex items-center justify-center"><span className="material-symbols-outlined text-sm" translate="no">verified</span></div>
            </div>
            <span className="text-xs font-label uppercase tracking-widest text-outline">Atualizado em: Janeiro de 2026</span>
          </div>
        </section>

        <section className="space-y-8 scroll-mt-32" id="termos">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-surface-container-high"></div>
            <h2 className="text-2xl font-bold tracking-tight">Termos de Uso</h2>
            <div className="h-px flex-1 bg-surface-container-high"></div>
          </div>
          <div className="prose prose-slate max-w-none space-y-6 text-on-surface-variant leading-relaxed">
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold text-on-surface mb-4">1. Elegibilidade e Cadastro</h3>
              <p>O uso da Plataforma Loterias é restrito a indivíduos com idade igual ou superior a 18 anos. Ao se cadastrar, o usuário garante a veracidade de todas as informações fornecidas, sob pena de suspensão imediata da conta.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-surface-container-low rounded-xl">
                <h3 className="font-bold text-on-surface mb-2">2. Propriedade Intelectual</h3>
                <p className="text-sm">Todo o conteúdo, incluindo algoritmos de sorteio, design de interface e marcas registradas, são de propriedade exclusiva da Plataforma Loterias.</p>
              </div>
              <div className="p-6 bg-surface-container-low rounded-xl">
                <h3 className="font-bold text-on-surface mb-2">3. Limitação de Responsabilidade</h3>
                <p className="text-sm">A plataforma não se responsabiliza por falhas técnicas decorrentes de má conexão do usuário ou dispositivos incompatíveis.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-8 scroll-mt-32" id="responsavel">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-surface-container-high"></div>
            <h2 className="text-2xl font-bold tracking-tight">Jogo Responsável</h2>
            <div className="h-px flex-1 bg-surface-container-high"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-primary text-on-primary p-10 rounded-xl flex flex-col justify-between min-h-[300px] relative overflow-hidden">
              <div className="relative z-10">
                <span className="material-symbols-outlined text-4xl mb-6" translate="no">timer</span>
                <h3 className="text-3xl font-bold mb-4">Limites de Depósito</h3>
                <p className="text-primary-fixed opacity-90 max-w-md">Gerencie seu orçamento definindo limites diários, semanais ou mensais. Uma ferramenta essencial para manter o jogo como uma forma de lazer saudável.</p>
              </div>
              <button className="relative z-10 mt-8 self-start bg-surface text-primary px-8 py-3 rounded-full font-bold hover:bg-primary-fixed transition-colors cursor-pointer">Configurar Limites</button>
              <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            </div>
            <div className="bg-surface-container-high p-10 rounded-xl flex flex-col justify-between text-on-surface">
              <div>
                <span className="material-symbols-outlined text-3xl mb-4 text-error" translate="no">block</span>
                <h3 className="text-xl font-bold mb-2">Autoexclusão</h3>
                <p className="text-sm text-on-surface-variant">Precisa de um tempo? Bloqueie seu acesso à plataforma por períodos de 24h até 6 meses.</p>
              </div>
              <a className="text-sm font-bold text-primary flex items-center gap-2 group cursor-pointer" href="#">
                  Ativar agora
                  <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform" translate="no">arrow_forward</span>
              </a>
            </div>
            <div className="bg-tertiary-fixed p-10 rounded-xl flex flex-col justify-center items-center text-center">
              <div className="w-16 h-16 bg-on-tertiary-fixed-variant/10 rounded-full flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-on-tertiary-fixed-variant" translate="no">psychology</span>
              </div>
              <h4 className="font-bold text-on-tertiary-fixed-variant mb-2">Sinais de Alerta</h4>
              <p className="text-xs text-on-tertiary-fixed-variant/80 uppercase tracking-widest font-bold">Faça o teste de autoavaliação</p>
            </div>
            <div className="md:col-span-2 bg-surface-container-lowest p-10 rounded-xl border border-outline-variant/20 flex items-center gap-8">
              <div className="hidden sm:block shrink-0">
                <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary text-4xl" translate="no">support_agent</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Canal Direto de Apoio</h3>
                <p className="text-on-surface-variant text-sm mb-4">Nossa equipe de suporte é treinada especificamente para auxiliar em casos de jogo compulsivo. Atendimento 24/7 de forma anônima e segura.</p>
                <div className="flex flex-wrap gap-4">
                  <span className="text-xs font-label bg-surface-container px-3 py-1 rounded-full text-on-surface">CHAT AO VIVO</span>
                  <span className="text-xs font-label bg-surface-container px-3 py-1 rounded-full text-on-surface">0800 123 4567</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12 scroll-mt-32" id="seguranca">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Sustentado pela Segurança</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto">Utilizamos tecnologia de criptografia de nível bancário e auditorias independentes para garantir que cada sorteio seja 100% justo.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-surface-container flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-3xl" translate="no">security</span>
              </div>
              <span className="text-[10px] font-label uppercase tracking-tighter">SSL Certified</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-surface-container flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-3xl" translate="no">shield</span>
              </div>
              <span className="text-[10px] font-label uppercase tracking-tighter">GDPR Compliant</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-surface-container flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-3xl" translate="no">lock</span>
              </div>
              <span className="text-[10px] font-label uppercase tracking-tighter">PCI DSS Level 1</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-surface-container flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-3xl" translate="no">gavel</span>
              </div>
              <span className="text-[10px] font-label uppercase tracking-tighter">Licensed Operator</span>
            </div>
          </div>
        </section>

        <section className="space-y-8 scroll-mt-32" id="privacidade">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-surface-container-high"></div>
            <h2 className="text-2xl font-bold tracking-tight">Política de Privacidade</h2>
            <div className="h-px flex-1 bg-surface-container-high"></div>
          </div>
          <div className="bg-surface-container-low p-10 rounded-xl space-y-6">
            <p className="text-on-surface-variant italic">"Seus dados são tratados como seu bem mais precioso. Não vendemos informações a terceiros sob nenhuma circunstância."</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div className="space-y-3">
                <h4 className="font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg" translate="no">visibility</span> Transparência no Uso
                </h4>
                <p className="text-on-surface-variant">Coletamos apenas o essencial para validação de identidade e processamento de pagamentos conforme exigido por lei.</p>
              </div>
              <div className="space-y-3">
                <h4 className="font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg" translate="no">delete_forever</span> Direito ao Esquecimento
                </h4>
                <p className="text-on-surface-variant">O usuário pode solicitar a exclusão total de seus dados da nossa base de dados ativa a qualquer momento através do suporte.</p>
              </div>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
