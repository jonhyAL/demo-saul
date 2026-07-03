import React from 'react';
import { modulos } from '../data/modulos';

export default function Presentacion({ onNext }) {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 animate-fade-in pb-20">
      <div className="mb-12">
        <h1 className="text-3xl md:text-5xl font-bold text-[#7B1E3A] font-['Lora'] mb-6">
          Presentación e Introducción
        </h1>
        
        <div className="bg-white rounded-xl shadow-sm border border-[#2C254D]/10 p-8 mb-8">
          <h2 className="text-2xl font-bold text-[#161427] font-['Lora'] mb-4">Presentación</h2>
          <p className="text-[#2C254D]/80 leading-relaxed mb-6">
            Bienvenido al curso de Formación de Instructores. Este programa ha sido diseñado cuidadosamente
            para dotarte de las herramientas pedagógicas y metodológicas necesarias para facilitar procesos de 
            enseñanza-aprendizaje en el ámbito laboral. Como instructor, jugarás un papel clave en el 
            desarrollo del capital humano de tu organización.
          </p>
          
          <h2 className="text-2xl font-bold text-[#161427] font-['Lora'] mb-4 mt-8">Introducción</h2>
          <p className="text-[#2C254D]/80 leading-relaxed mb-6">
            La capacitación es mucho más que impartir una clase; es una herramienta estratégica para el
            desarrollo de competencias. A lo largo de este curso exploraremos los "Tres Saberes" fundamentales
            que todo instructor debe movilizar en sus participantes:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
             <div className="bg-[#F5F1F2] p-5 rounded-lg border-t-4 border-[#7B1E3A]">
               <h3 className="font-bold text-[#7B1E3A] mb-2 flex items-center gap-2">
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                 Saber Teórico
               </h3>
               <p className="text-sm text-[#2C254D]/70">Conocimientos, conceptos, hechos y principios.</p>
             </div>
             <div className="bg-[#F5F1F2] p-5 rounded-lg border-t-4 border-[#3D8B6D]">
               <h3 className="font-bold text-[#3D8B6D] mb-2 flex items-center gap-2">
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>
                 Saber Práctico
               </h3>
               <p className="text-sm text-[#2C254D]/70">Habilidades, destrezas procedimentales y aplicación.</p>
             </div>
             <div className="bg-[#F5F1F2] p-5 rounded-lg border-t-4 border-[#2C254D]">
               <h3 className="font-bold text-[#2C254D] mb-2 flex items-center gap-2">
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                 Saber Ser
               </h3>
               <p className="text-sm text-[#2C254D]/70">Actitudes, valores, motivación y comportamiento.</p>
             </div>
          </div>
        </div>

        <div className="bg-[#3D6B84] text-white p-8 rounded-xl shadow-md mb-8 flex items-start gap-6">
          <div className="bg-white/10 p-4 rounded-full flex-shrink-0 hidden md:block">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold font-['Lora'] mb-3">Objetivo General</h2>
            <p className="text-white/90 text-lg leading-relaxed">
              Al finalizar el curso, el participante diseñará, impartirá y evaluará sesiones de capacitación 
              bajo la modalidad presencial grupal, aplicando los principios pedagógicos adecuados para 
              facilitar el desarrollo de competencias en el capital humano.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#2C2C2C] mb-4 text-center md:text-left">Objetivos Particulares</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {modulos.slice(0,3).map((mod, idx) => (
                <div key={idx} className="bg-white p-5 rounded-lg shadow-sm border border-[#E8E4DE] relative overflow-hidden group hover:border-[#3D6B84] transition-colors">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[#F8F7F4] rounded-bl-full -z-10 group-hover:bg-[#3D6B84]/5 transition-colors"></div>
                  <div className="text-3xl font-bold text-[#E8E4DE] mb-2">{idx + 1}</div>
                  <p className="text-[#2C2C2C] font-medium text-sm">{mod.objetivo}</p>
                </div>
             ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-[#E8E4DE] pt-8">
        <button 
          onClick={onNext}
          className="mt-8 px-6 py-3 bg-[#7B1E3A] text-white rounded-lg font-bold hover:bg-[#922B4A] transition-colors flex items-center justify-center gap-2"
        >
          Ir al Módulo 1
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
    </div>
  );
}