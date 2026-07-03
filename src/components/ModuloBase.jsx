import React, { useState } from 'react';
import Actividad from './Actividad';

export default function ModuloBase({ modulo, onComplete, isCompleted, hideSiguiente, onNext }) {
  const [temasExpandidos, setTemasExpandidos] = useState([0]); // First topic open by default

  const toggleTema = (index) => {
    if (temasExpandidos.includes(index)) {
      setTemasExpandidos(temasExpandidos.filter(i => i !== index));
    } else {
      setTemasExpandidos([...temasExpandidos, index]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 animate-fade-in pb-20">
      
      {/* Header Módulo */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-5xl font-bold text-[#3D6B84] font-['Lora'] mb-4 leading-tight">
          {modulo.titulo}
        </h1>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-[#E8E4DE] flex items-start gap-4">
          <div className="bg-[#3D6B84]/10 p-3 rounded-lg text-[#3D6B84]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 12 12 12 8"></polyline><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          </div>
          <div>
            <h3 className="font-bold text-[#2C2C2C] mb-1">Objetivo del Módulo</h3>
            <p className="text-[#6B6B6B] leading-relaxed">{modulo.objetivo}</p>
          </div>
        </div>
      </div>

      {/* Accordion de Temas */}
      <div className="space-y-4 mb-10">
        <h2 className="text-2xl font-bold text-[#2C2C2C] font-['Lora'] mb-4">Temario</h2>
        
        {modulo.temas.map((tema, index) => {
          const expandido = temasExpandidos.includes(index);
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-[#E8E4DE] overflow-hidden transition-all duration-200">
              <div 
                className="p-5 flex items-center justify-between cursor-pointer hover:bg-[#F8F7F4] transition-colors"
                onClick={() => toggleTema(index)}
              >
                <h3 className="font-bold text-[#2C2C2C]">{tema.titulo}</h3>
                <div className={`transition-transform duration-200 text-[#6B6B6B] ${expandido ? 'rotate-180' : ''}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>
              </div>
              
              <div className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${expandido ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pt-2 border-t border-[#E8E4DE]">
                  <p className="text-[#6B6B6B] leading-relaxed mt-3">{tema.contenido}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Especial para Modulo 3 - Estrategias Grupales */}
      {modulo.estrategias && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-[#2C2C2C] font-['Lora'] mb-4">Estrategias Grupales</h2>
          <div className="bg-white rounded-xl shadow-sm border border-[#E8E4DE] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#3D6B84] text-white">
                  <th className="p-4 font-semibold text-sm w-1/3">Estrategia</th>
                  <th className="p-4 font-semibold text-sm">Descripción</th>
                </tr>
              </thead>
              <tbody>
                {modulo.estrategias.map((est, idx) => (
                  <tr key={idx} className="border-b border-[#E8E4DE] last:border-0 hover:bg-[#F8F7F4]">
                    <td className="p-4 font-medium text-[#2C2C2C]">{est.nombre}</td>
                    <td className="p-4 text-[#6B6B6B] text-sm">{est.descripcion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Especial para Modulo 3 - Materiales */}
      {modulo.materiales && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-[#2C2C2C] font-['Lora'] mb-4">Materiales Didácticos</h2>
          <div className="flex flex-wrap gap-2">
            {modulo.materiales.map((mat, idx) => (
              <span key={idx} className="bg-white border border-[#E8E4DE] text-[#2C2C2C] px-4 py-2 rounded-full text-sm shadow-sm flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#5A8A7A]"></div>
                {mat}
              </span>
            ))}
          </div>
        </div>
      )}
      
       {/* Especial para Modulo 4 - Cronograma */}
       {modulo.cronograma && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-[#2C2C2C] font-['Lora'] mb-4">Cronograma del Curso (Ejemplo)</h2>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#E8E4DE] flex flex-col md:flex-row items-center justify-between gap-4">
             {modulo.cronograma.map((c, idx) => (
                <div key={idx} className="flex-1 w-full text-center relative">
                  <div className="bg-[#3D6B84] text-white font-bold py-2 rounded-t-lg">{c.mod}</div>
                  <div className="bg-[#F8F7F4] py-3 text-[#2C2C2C] font-medium border border-[#E8E4DE] border-t-0 rounded-b-lg">{c.horas}</div>
                  {idx < modulo.cronograma.length - 1 && (
                     <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 text-[#E8E4DE]">
                       <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                     </div>
                  )}
                </div>
             ))}
          </div>
        </div>
      )}

      {/* Síntesis */}
      <div className="bg-[#5A8A7A]/10 rounded-xl p-6 border border-[#5A8A7A]/20 mb-10">
        <h3 className="font-bold text-[#5A8A7A] mb-2 flex items-center gap-2">
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
           Síntesis del Módulo
        </h3>
        <p className="text-[#2C2C2C] italic">{modulo.sintesis}</p>
      </div>

      {/* Actividad */}
      {modulo.actividad && (
        <Actividad 
          moduloId={modulo.id} 
          onComplete={onComplete}
          isCompleted={isCompleted}
        />
      )}

      {isCompleted && !hideSiguiente && (
         <div className="mt-12 flex justify-end">
           <button 
             onClick={onNext}
             className="px-6 py-3 bg-[#5A8A7A] text-white rounded-lg font-medium hover:bg-[#487364] transition-colors flex items-center gap-2"
           >
             Ir al siguiente módulo
             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
           </button>
         </div>
      )}

    </div>
  );
}