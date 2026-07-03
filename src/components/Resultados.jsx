import React from 'react';
import { modulos } from '../data/modulos';

export default function Resultados({ calificacion, respuestas, reiniciar }) {
  const aprobado = calificacion >= 70;

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 animate-fade-in pb-20">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-bold text-[#3D6B84] mb-4">
          Resultados Finales
        </h1>
      </div>

      <div className={`rounded-xl p-8 shadow-sm flex flex-col items-center justify-center text-center mb-10 ${
        aprobado ? 'bg-white border-2 border-[#6BAE8E]' : 'bg-white border-2 border-[#8B6F6F]'
      }`}>
        <div className="mb-4">
          {aprobado ? (
            <div className="w-24 h-24 rounded-full bg-[#6BAE8E]/20 flex items-center justify-center mx-auto text-[#6BAE8E]">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
            </div>
          ) : (
            <div className="w-24 h-24 rounded-full bg-[#8B6F6F]/20 flex items-center justify-center mx-auto text-[#8B6F6F]">
             <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            </div>
          )}
        </div>
        
        <h2 className="text-2xl font-bold text-[#2C2C2C] mb-2">
          {aprobado ? '¡Felicidades, has aprobado!' : 'Necesitas repasar.'}
        </h2>
        <p className="text-[#6B6B6B] mb-6 max-w-lg">
          {aprobado 
            ? 'Has demostrado una excelente comprensión de los conceptos clave para la formación de instructores.' 
            : 'Tu puntuación está por debajo del 70% requerido. Te invitamos a repasar los módulos y volver a intentarlo.'}
        </p>

        <div className="text-6xl font-bold mb-8">
          <span className={aprobado ? 'text-[#6BAE8E]' : 'text-[#8B6F6F]'}>{calificacion}%</span>
        </div>

        {!aprobado && (
          <button 
            onClick={reiniciar}
            className="px-8 py-3 bg-[#3D6B84] text-white rounded-lg font-medium hover:bg-[#2D4A57] transition-colors"
          >
            Repetir Evaluación
          </button>
        )}
      </div>

      {aprobado && (
        <div className="mb-12">
          <h3 className="text-xl font-bold text-[#2C2C2C] mb-4 text-center">Tu Certificado</h3>
          
          <div className="bg-[#F8F7F4] p-2 border-2 border-[#E8E4DE] rounded mx-auto max-w-3xl shadow-sm relative">
            <div className="border-2 border-[#E8E4DE] rounded bg-white p-10 text-center relative overflow-hidden">
               {/* Sello de agua simulado */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>

              <div className="text-sm font-semibold text-[#6B6B6B] tracking-widest uppercase mb-4">Certificado de Aprobación</div>
              
              <h4 className="text-3xl md:text-4xl font-bold font-['Lora'] text-[#3D6B84] mb-8 leading-tight">
                Curso de Formación<br/>de Instructores
              </h4>
              
              <p className="text-lg text-[#2C2C2C] mb-8 italic">
                Este documento certifica que has completado satisfactoriamente el curso con una calificación de <strong className="text-[#6BAE8E] font-bold not-italic">{calificacion}%</strong>.
              </p>
              
              <div className="flex justify-center items-center space-x-6 mt-12 pt-8 border-t border-[#E8E4DE]">
                <div className="text-center">
                  <div className="w-32 h-px bg-[#2C2C2C] mb-2 mx-auto"></div>
                  <div className="text-xs text-[#6B6B6B]">Instructores del Curso</div>
                </div>
              </div>
            </div>
          </div>
          
           <div className="mt-8 flex justify-center">
             <button 
              onClick={() => alert("Simulando descarga de certificado en PDF...")}
              className="px-6 py-3 bg-[#6BAE8E] text-white rounded-lg font-medium hover:bg-[#5A8A7A] transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              Descargar Certificado
            </button>
           </div>
        </div>
      )}
      
      <div className="bg-white rounded-xl shadow-sm border border-[#E8E4DE] p-6 mb-10">
        <h3 className="text-xl font-bold text-[#2C2C2C] mb-4">Resumen de Respuestas</h3>
        
        <div className="space-y-4">
          {respuestas.map((r, index) => (
             <div key={index} className={`p-4 rounded-lg flex gap-4 ${r.esCorrecta ? 'bg-[#6BAE8E]/10' : 'bg-[#8B6F6F]/10'}`}>
                <div className="mt-1">
                  {r.esCorrecta ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="text-[#6BAE8E]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="text-[#8B6F6F]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
                  )}
                </div>
                <div>
                  <p className="font-medium text-[#2C2C2C] mb-1">{index + 1}. {r.preguntaStr}</p>
                  <p className="text-sm text-[#6B6B6B]">Tu respuesta: {r.respuestaStr}</p>
                  {!r.esCorrecta && (
                    <p className="text-sm font-medium text-[#6BAE8E] mt-1">Correcta: {r.correctaStr}</p>
                  )}
                </div>
             </div>
          ))}
        </div>
      </div>

    </div>
  );
}