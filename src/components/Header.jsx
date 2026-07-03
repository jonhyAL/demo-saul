import React from 'react';
import { modulos } from '../data/modulos';

export default function Header({ currentSection, modulosCompletados, isEvaluacionCompleted }) {
  const modulosCount = modulos.length;
  // Calculamos progreso: cada módulo es 20%, evaluación final es 20%
  const progresoModulos = (modulosCompletados.length / modulosCount) * 80;
  const progresoEvaluacion = isEvaluacionCompleted ? 20 : 0;
  const progresoTotal = progresoModulos + progresoEvaluacion;

  return (
    <header className="bg-white border-b border-[#E8E4DE] sticky top-0 z-40 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex-1 w-full truncate">
        <h2 className="text-[#2C2C2C] font-semibold text-lg truncate">¡Inspira, Enseña y Transforma!</h2>
        <p className="text-[#6B6B6B] text-sm hidden md:block">Participante: Invitado</p>
      </div>
      
      {currentSection !== 'portada' && currentSection !== 'resultados' && (
        <div className="w-full md:w-64 flex flex-col gap-2">
          <div className="flex justify-between items-center text-sm font-medium">
            <span className="text-[#6B6B6B]">Progreso del curso</span>
            <span className="text-[#3D6B84]">{progresoTotal}%</span>
          </div>
          <div className="w-full bg-[#F8F7F4] rounded-full h-2.5 overflow-hidden border border-[#E8E4DE]">
            <div 
              className="bg-[#6BAE8E] h-2.5 rounded-full transition-all duration-500 ease-in-out" 
              style={{ width: `${progresoTotal}%` }}
            ></div>
          </div>
        </div>
      )}
    </header>
  );
}