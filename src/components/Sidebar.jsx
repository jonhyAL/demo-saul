import React from 'react';
import { Home, BookOpen, BookOpenCheck, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Sidebar({ currentSection, navigateTo, modulosCompletados, isEvaluacionCompleted, onClose }) {
  
  const navItems = [
    { id: 'portada', titulo: 'Inicio', icon: <Home size={20} /> },
    { id: 'presentacion', titulo: 'Presentación', icon: <BookOpen size={20} /> },
    { id: 'modulo-1', titulo: 'Módulo 1', icon: <span className="font-bold w-5 text-center">1</span>, isModulo: true },
    { id: 'modulo-2', titulo: 'Módulo 2', icon: <span className="font-bold w-5 text-center">2</span>, isModulo: true },
    { id: 'modulo-3', titulo: 'Módulo 3', icon: <span className="font-bold w-5 text-center">3</span>, isModulo: true },
    { id: 'modulo-4', titulo: 'Módulo 4', icon: <span className="font-bold w-5 text-center">4</span>, isModulo: true },
    { id: 'evaluacion', titulo: 'Evaluación Final', icon: <ShieldCheck size={20} /> },
  ];

  const checkCompleted = (id) => {
    if (id.startsWith('modulo-')) {
      const modId = parseInt(id.split('-')[1]);
      return modulosCompletados.includes(modId);
    }
    if (id === 'evaluacion' || id === 'resultados') {
      return isEvaluacionCompleted;
    }
    return false;
  };

  return (
    <aside className="w-[280px] md:w-[260px] bg-[#161427] border-r border-[#2C254D] text-[#F8F6F7] flex-shrink-0 h-full overflow-y-auto flex flex-col pt-4 md:pt-0 shadow-2xl md:shadow-none">
      <div className="p-6 border-b border-[#2C254D] flex justify-between items-center bg-[#161427]">
        <div className="flex items-center gap-3 text-white">
          <BookOpenCheck size={28} className="text-[#B04A6A]" />
          <span className="font-['Lora'] font-bold text-lg leading-tight uppercase tracking-wide">Formación<br/>Docente</span>
        </div>
      </div>
      
      <nav className="flex-1 py-4">
        <ul className="space-y-1 px-3">
          {navItems.map((item) => {
            const isActive = currentSection === item.id || (item.id === 'evaluacion' && currentSection === 'resultados');
            const isCompleted = checkCompleted(item.id);

            return (
              <li key={item.id}>
                <button
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-colors text-left
                    ${isActive 
                      ? 'bg-[#7B1E3A] text-white font-medium shadow-md' 
                      : 'text-[#B8B2C8] hover:bg-[#2C254D] hover:text-[#F8F6F7]'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div className={`${isActive ? 'text-[#F5F1F2]' : 'text-[#B04A6A]'} flex justify-center`}>
                      {item.icon}
                    </div>
                    <span>{item.titulo}</span>
                  </div>
                  {isCompleted && (
                    <CheckCircle2 size={16} className="text-[#3D8B6D]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-6 border-t border-[#2C254D] text-xs text-[#B8B2C8]/50">
        v1.0.0 SPA React
      </div>
    </aside>
  );
}