import React, { useState } from 'react';
import { evaluacion } from '../data/evaluacion';

export default function EvaluacionFinal({ onComplete, setCalificacion, setRespuestasUser }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [respuestas, setRespuestas] = useState({});
  const [terminado, setTerminado] = useState(false);

  const handleOpcionSelect = (index) => {
    setRespuestas({ ...respuestas, [currentQuestion]: index });
  };

  const handleNext = () => {
    if (currentQuestion < evaluacion.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calcularResultados();
    }
  };

  const calcularResultados = () => {
    let correctasCount = 0;
    const detallesRespuestas = [];

    evaluacion.forEach((q, idx) => {
      const isCorrect = respuestas[idx] === q.correcta;
      if (isCorrect) correctasCount++;
      
      detallesRespuestas.push({
        preguntaId: q.id,
        preguntaStr: q.pregunta,
        respuestaAportada: respuestas[idx],
        respuestaStr: q.opciones[respuestas[idx]],
        esCorrecta: isCorrect,
        correctaIdx: q.correcta,
        correctaStr: q.opciones[q.correcta]
      });
    });

    const score = Math.round((correctasCount / evaluacion.length) * 100);
    setCalificacion(score);
    setRespuestasUser(detallesRespuestas);
    setTerminado(true);
    onComplete(); // Navigate to results
  };

  const progreso = ((currentQuestion) / evaluacion.length) * 100;
  const preguntaActual = evaluacion[currentQuestion];
  const tieneRespuesta = respuestas[currentQuestion] !== undefined;

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 animate-fade-in pb-20">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-bold text-[#3D6B84] mb-4">
          Evaluación Final
        </h1>
        <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
          Demuestra lo aprendido en los módulos anteriores. Necesitas al menos 70% para aprobar.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-[#E8E4DE] overflow-hidden mb-8">
        
        {/* Progress Bar inside card */}
        <div className="px-8 pt-8 pb-4">
          <div className="flex justify-between text-sm font-medium text-[#6B6B6B] mb-2">
            <span>Pregunta {currentQuestion + 1} de {evaluacion.length}</span>
            <span>{Math.round(progreso)}%</span>
          </div>
          <div className="w-full bg-[#F8F7F4] rounded-full h-2">
            <div 
              className="bg-[#3D6B84] h-2 rounded-full transition-all duration-300"
              style={{ width: `${progreso}%` }}
            ></div>
          </div>
        </div>

        <div className="p-8">
          <h2 className="text-xl font-bold text-[#2C2C2C] mb-6">
            {preguntaActual.id}. {preguntaActual.pregunta}
          </h2>

          <div className="space-y-3">
            {preguntaActual.opciones.map((opcion, idx) => {
              const isSelected = respuestas[currentQuestion] === idx;
              
              return (
                <div 
                  key={idx}
                  onClick={() => handleOpcionSelect(idx)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-colors flex items-center gap-3
                    ${isSelected 
                      ? 'border-[#3D6B84] bg-[#EEF4F7]' 
                      : 'border-[#E8E4DE] hover:border-[#3D6B84]/50 hover:bg-[#F8F7F4]'
                    }
                  `}
                >
                  <div className={`w-5 h-5 rounded-full border flex flex-shrink-0 items-center justify-center ${isSelected ? 'border-[#3D6B84]' : 'border-[#6B6B6B]'}`}>
                    {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[#3D6B84]"></div>}
                  </div>
                  <span className={`text-[#2C2C2C] ${isSelected ? 'font-medium' : ''}`}>{opcion}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-8 py-5 border-t border-[#E8E4DE] bg-[#F8F7F4] flex justify-end">
          <button
            onClick={handleNext}
            disabled={!tieneRespuesta}
            className={`px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2
              ${tieneRespuesta 
                ? 'bg-[#3D6B84] text-white hover:bg-[#2D4A57]' 
                : 'bg-[#E8E4DE] text-[#6B6B6B] cursor-not-allowed'
              }
            `}
          >
            {currentQuestion < evaluacion.length - 1 ? 'Siguiente Pregunta' : 'Finalizar Evaluación'}
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>

      </div>
    </div>
  );
}