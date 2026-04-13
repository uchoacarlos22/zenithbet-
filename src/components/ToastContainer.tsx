import { useToastStore } from '../store/useToastStore';

export function ToastContainer() {
  const toasts = useToastStore(state => state.toasts);
  const removeToast = useToastStore(state => state.removeToast);

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map(toast => {
        const bg = toast.type === 'error' ? 'bg-error text-on-error' : toast.type === 'success' ? 'bg-secondary text-white' : 'bg-surface-container-highest text-on-surface';
        const icon = toast.type === 'error' ? 'error' : toast.type === 'success' ? 'check_circle' : 'info';
        
        return (
          <div key={toast.id} className={`${bg} px-5 py-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-5 duration-300 pointer-events-auto border border-outline-variant/10 min-w-[300px]`}>
            <span className="material-symbols-outlined text-xl" translate="no" style={{fontVariationSettings: "'FILL' 1"}}>{icon}</span>
            <p className="font-bold text-sm tracking-wide flex-1">{toast.message}</p>
            <button onClick={() => removeToast(toast.id)} className="opacity-50 hover:opacity-100 cursor-pointer p-1 rounded-full hover:bg-black/10 transition-colors">
               <span className="material-symbols-outlined text-sm" translate="no">close</span>
            </button>
          </div>
        )
      })}
    </div>
  )
}
