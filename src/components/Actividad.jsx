import React, { useState, useEffect } from 'react';
import { modulos } from '../data/modulos';

export default function Actividad({ moduloId, onComplete, isCompleted }) {
  const actividad = modulos.find(m => m.id === moduloId)?.actividad;
  const [completadaLocal, setCompletadaLocal] = useState(isCompleted);

  // Cada vez que el componente recibe un nuevo moduloId o reactualiza si isCompleted, resincroniza el estado local
  useEffect(() => {
    setCompletadaLocal(isCompleted);
  }, [moduloId, isCompleted]);

  if (!actividad) return null;

  const handleComplete = () => {
    setCompletadaLocal(true);
    onComplete(moduloId);
  };

  const renderContent = () => {
    switch (actividad.tipo) {
      case 'acuerdo':
        return <ActividadAcuerdo actividad={actividad} onComplete={handleComplete} isCompleted={completadaLocal} />;
      case 'plan':
        return <ActividadPlan actividad={actividad} onComplete={handleComplete} isCompleted={completadaLocal} />;
      case 'escenario':
        return <ActividadEscenario actividad={actividad} onComplete={handleComplete} isCompleted={completadaLocal} />;
      case 'instrumentos':
        return <ActividadInstrumentos actividad={actividad} onComplete={handleComplete} isCompleted={completadaLocal} />;
      default:
        return <div>Tipo de actividad no reconocido</div>;
    }
  };

  return (
    <div className="mt-10 border-l-4 border-[#3D6B84] bg-white rounded-r-xl shadow-sm p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="text-[#3D6B84]" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
        <h3 className="text-xl font-bold font-['Lora'] text-[#2C2C2C]">{actividad.titulo}</h3>
      </div>
      
      {renderContent()}

      {completadaLocal && (
        <div className="mt-6 p-4 bg-[#6BAE8E]/10 rounded-lg flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="text-[#6BAE8E] flex-shrink-0" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          <span className="text-[#2C2C2C] font-medium">¡Actividad completada exitosamente!</span>
        </div>
      )}
    </div>
  );
}

function ActividadAcuerdo({ actividad, onComplete, isCompleted }) {
  const [respuestas, setRespuestas] = useState({});

  useEffect(() => {
    if (!isCompleted) {
      setRespuestas({});
    }
  }, [actividad, isCompleted]);

  const isAllAnswered = Object.keys(respuestas).length === actividad.afirmaciones.length;

  return (
    <div>
      <div className="space-y-4 mb-6">
        {actividad.afirmaciones.map((afirmacion, idx) => (
          <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-[#F8F7F4] rounded-lg gap-4">
            <span className="text-[#2C2C2C]">{afirmacion}</span>
            <div className="flex gap-4 flex-shrink-0">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name={`afirmacion-${idx}`} 
                  disabled={isCompleted}
                  checked={respuestas[idx] === 'acuerdo'}
                  onChange={() => setRespuestas({...respuestas, [idx]: 'acuerdo'})}
                  className="w-4 h-4 text-[#3D6B84] border-[#6B6B6B] focus:ring-[#3D6B84]"
                />
                <span className="text-sm">De acuerdo</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name={`afirmacion-${idx}`} 
                  disabled={isCompleted}
                  checked={respuestas[idx] === 'desacuerdo'}
                  onChange={() => setRespuestas({...respuestas, [idx]: 'desacuerdo'})}
                  className="w-4 h-4 text-[#3D6B84] border-[#6B6B6B] focus:ring-[#3D6B84]"
                />
                <span className="text-sm">En desacuerdo</span>
              </label>
            </div>
          </div>
        ))}
      </div>
      {!isCompleted && (
        <button 
          onClick={onComplete}
          disabled={!isAllAnswered}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            isAllAnswered ? 'bg-[#3D6B84] text-white hover:bg-[#2D4A57]' : 'bg-[#E8E4DE] text-[#6B6B6B] cursor-not-allowed'
          }`}
        >
          Enviar reflexión
        </button>
      )}
    </div>
  );
}

function ActividadPlan({ actividad, onComplete, isCompleted }) {
  const [recurso, setRecurso] = useState('');

  useEffect(() => {
    if (!isCompleted) {
      setRecurso('');
    }
  }, [actividad, isCompleted]);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-[#F8F7F4] p-3 rounded-lg border border-[#E8E4DE]">
          <div className="text-xs text-[#6B6B6B] mb-1">Tema</div>
          <div className="font-medium">{actividad.datosLectura.tema}</div>
        </div>
        <div className="bg-[#F8F7F4] p-3 rounded-lg border border-[#E8E4DE]">
          <div className="text-xs text-[#6B6B6B] mb-1">Duración</div>
          <div className="font-medium">{actividad.datosLectura.duracion}</div>
        </div>
        <div className="bg-[#F8F7F4] p-3 rounded-lg border border-[#E8E4DE] md:col-span-2">
          <div className="text-xs text-[#6B6B6B] mb-1">Objetivo</div>
          <div className="font-medium">{actividad.datosLectura.objetivo}</div>
        </div>
        <div className="bg-[#F8F7F4] p-3 rounded-lg border border-[#E8E4DE]">
          <div className="text-xs text-[#6B6B6B] mb-1">Técnica</div>
          <div className="font-medium">{actividad.datosLectura.tecnica}</div>
        </div>
        <div className="bg-[#F8F7F4] p-3 rounded-lg border border-[#E8E4DE]">
          <div className="text-xs text-[#6B6B6B] mb-1">Material</div>
          <div className="font-medium">{actividad.datosLectura.material}</div>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-[#2C2C2C] font-medium mb-2">{actividad.pregunta}</label>
        <textarea 
          className="w-full border-2 border-[#E8E4DE] rounded-lg p-3 focus:outline-none focus:border-[#3D6B84] transition-colors"
          rows="3"
          placeholder="Escribe tu respuesta aquí..."
          value={recurso}
          onChange={(e) => setRecurso(e.target.value)}
          disabled={isCompleted}
        ></textarea>
      </div>

      {!isCompleted && (
        <button 
          onClick={onComplete}
          disabled={recurso.trim().length === 0}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            recurso.trim().length > 0 ? 'bg-[#3D6B84] text-white hover:bg-[#2D4A57]' : 'bg-[#E8E4DE] text-[#6B6B6B] cursor-not-allowed'
          }`}
        >
          Registrar respuesta
        </button>
      )}
    </div>
  );
}

function ActividadEscenario({ actividad, onComplete, isCompleted }) {
  const [seleccion, setSeleccion] = useState(null);
  const [mostrarFeedback, setMostrarFeedback] = useState(isCompleted);

  useEffect(() => {
    if (!isCompleted) {
      setSeleccion(null);
      setMostrarFeedback(false);
    } else {
       setMostrarFeedback(true);
    }
  }, [actividad, isCompleted]);

  const handleConfirmar = () => {
    setMostrarFeedback(true);
    onComplete();
  };

  return (
    <div>
      <div className="p-4 bg-[#F8F7F4] rounded-lg mb-6 text-[#2C2C2C] italic">
        "{actividad.situacion}"
      </div>

      <div className="space-y-3 mb-6">
        {actividad.opciones.map((opcion, idx) => {
          const isSelected = seleccion === idx;
          return (
            <div 
              key={idx}
              onClick={() => !isCompleted && setSeleccion(idx)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-colors
                ${isSelected ? 'border-[#3D6B84] bg-[#EEF4F7]' : 'border-[#E8E4DE] bg-white hover:border-[#3D6B84]/50'}
                ${isCompleted && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-1 w-5 h-5 rounded-full border flex flex-shrink-0 items-center justify-center ${isSelected ? 'border-[#3D6B84]' : 'border-[#6B6B6B]'}`}>
                  {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[#3D6B84]"></div>}
                </div>
                <span className="text-[#2C2C2C]">{opcion.texto}</span>
              </div>
              {mostrarFeedback && isSelected && (
                 <div className={`mt-3 pl-8 text-sm font-medium ${idx === 1 ? 'text-[#6BAE8E]' : 'text-[#8B6F6F]'}`}>
                   {opcion.feedback}
                 </div>
              )}
            </div>
          );
        })}
      </div>

      {!isCompleted && !mostrarFeedback && (
        <button 
          onClick={handleConfirmar}
          disabled={seleccion === null}
          className={`px-6 py-2 rounded-lg font-medium transition-colors border ${
            seleccion !== null ? 'bg-[#3D6B84] text-white hover:bg-[#2D4A57]' : 'bg-[#E8E4DE] text-[#6B6B6B] cursor-not-allowed'
          }`}
        >
          Confirmar elección
        </button>
      )}
    </div>
  );
}

function ActividadInstrumentos({ actividad, onComplete, isCompleted }) {
  const [respuestas, setRespuestas] = useState({});
  const [verificando, setVerificando] = useState(isCompleted);

  useEffect(() => {
    if (!isCompleted) {
      setRespuestas({});
      setVerificando(false);
    } else {
       setVerificando(true);
    }
  }, [actividad, isCompleted]);

  const isAllAnswered = Object.keys(respuestas).length === actividad.situaciones.length;

  const handleVerificar = () => {
    setVerificando(true);
    onComplete();
  };

  return (
    <div>
      <div className="space-y-6 mb-6">
        {actividad.situaciones.map((sit, idx) => {
          const seleccion = respuestas[idx];
          const esCorrecta = seleccion === sit.correcta;
          
          return (
            <div key={idx} className={`p-4 rounded-lg border-2 ${
              verificando 
                ? (esCorrecta ? 'border-[#6BAE8E] bg-[#6BAE8E]/5' : 'border-[#8B6F6F] bg-[#8B6F6F]/5') 
                : 'border-[#E8E4DE] bg-[#F8F7F4]'
            }`}>
              <div className="mb-3 text-[#2C2C2C]">{sit.texto}</div>
              
              <select 
                className="w-full p-2 border border-[#E8E4DE] rounded-lg focus:outline-none focus:border-[#3D6B84] bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
                value={respuestas[idx] || ''}
                onChange={(e) => setRespuestas({...respuestas, [idx]: e.target.value})}
                disabled={isCompleted || verificando}
              >
                <option value="" disabled>Selecciona un instrumento...</option>
                {sit.opciones.map((opc, oIdx) => (
                  <option key={oIdx} value={opc}>{opc}</option>
                ))}
              </select>

              {verificando && (
                <div className={`mt-2 text-sm font-medium flex items-center gap-1 ${esCorrecta ? 'text-[#6BAE8E]' : 'text-[#8B6F6F]'}`}>
                  {esCorrecta ? (
                    <>Correcto</>
                  ) : (
                    <>Incorrecto. La mejor opción es: {sit.correcta}</>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!isCompleted && !verificando && (
        <button 
          onClick={handleVerificar}
          disabled={!isAllAnswered}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            isAllAnswered ? 'bg-[#3D6B84] text-white hover:bg-[#2D4A57]' : 'bg-[#E8E4DE] text-[#6B6B6B] cursor-not-allowed'
          }`}
        >
          Verificar respuestas
        </button>
      )}
    </div>
  );
}