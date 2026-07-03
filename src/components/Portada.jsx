import React from 'react';

export default function Portada({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#F8F7F4] animate-fade-in relative overflow-hidden">
      
      {/* Elementos decorativos */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-[#7B1E3A]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#2C254D]/5 rounded-full blur-3xl"></div>

      <div className="max-w-4xl w-full text-center relative z-10">
        
        <div className="mb-4 inline-block bg-[#7B1E3A]/10 text-[#7B1E3A] px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase shadow-sm">
          Curso de Capacitación
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#161427] font-['Lora'] mb-6 leading-tight">
          ¡Inspira, Enseña <br />y <span className="text-[#7B1E3A]">Transforma!</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-[#2C254D]/80 mb-12 max-w-2xl mx-auto">
          Curso de Formación del Capital Humano <br className="hidden md:block" />
          <span className="text-base md:text-lg font-medium bg-[#3D8B6D]/10 text-[#3D8B6D] px-3 py-1 rounded inline-block mt-3 border border-[#3D8B6D]/20">Modalidad Presencial Grupal</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-16">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#2C254D]/10 flex flex-col items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="text-[#7B1E3A] mb-3" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path></svg>
            <span className="font-bold text-xl text-[#161427]">4 Módulos</span>
            <span className="text-sm text-[#2C254D]/70">De aprendizaje</span>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#2C254D]/10 flex flex-col items-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="text-[#B04A6A] mb-3" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            <span className="font-bold text-xl text-[#161427]">20 Horas</span>
            <span className="text-sm text-[#2C254D]/70">Duración total</span>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#2C254D]/10 flex flex-col items-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="text-[#3D8B6D] mb-3" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <span className="font-bold text-xl text-[#161427]">Constancia</span>
            <span className="text-sm text-[#2C254D]/70">Evaluación Final</span>
          </div>
        </div>

        <button 
          onClick={onStart}
          className="px-8 py-4 bg-[#7B1E3A] text-white rounded-lg font-bold text-lg hover:bg-[#922B4A] transition-all transform hover:-translate-y-1 shadow-md hover:shadow-lg flex items-center justify-center mx-auto gap-2 group"
        >
          Comenzar el curso
          <svg xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-x-1 transition-transform" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>

        <div className="mt-20 pt-8 border-t border-[#E8E4DE] text-sm text-[#6B6B6B]">
          <p className="font-medium mb-2 uppercase tracking-widest text-xs">Desarrollado por:</p>
          <p>Denise Márquez Cantero · Guadalupe Rodríguez Jarillo · Alejandro Molina Reyes · Saúl Solano Jaimes</p>
        </div>

      </div>
    </div>
  );
}