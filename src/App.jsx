import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Portada from './components/Portada';
import Presentacion from './components/Presentacion';
import ModuloBase from './components/ModuloBase';
import EvaluacionFinal from './components/EvaluacionFinal';
import Resultados from './components/Resultados';
import { modulos } from './data/modulos';

function App() {
  const [currentSection, setCurrentSection] = useState('portada'); // portada, presentacion, modulo-1, modulo-2, ..., evaluacion, resultados
  const [modulosCompletados, setModulosCompletados] = useState([]); // Array de IDs de modulos: [1, 2, 3, 4]
  const [isEvaluacionCompleted, setIsEvaluacionCompleted] = useState(false);
  const [calificacionFinal, setCalificacionFinal] = useState(0);
  const [respuestasUser, setRespuestasUser] = useState([]);

  const navigateTo = (section) => {
    window.scrollTo(0, 0);
    setCurrentSection(section);
  };

  const handleModuloComplete = (moduloId) => {
    if (!modulosCompletados.includes(moduloId)) {
      setModulosCompletados([...modulosCompletados, moduloId]);
    }
  };

  const reiniciarEvaluacion = () => {
    setIsEvaluacionCompleted(false);
    setCalificacionFinal(0);
    setRespuestasUser([]);
    navigateTo('evaluacion');
  };

  const renderContent = () => {
    if (currentSection === 'portada') {
      return <Portada onStart={() => navigateTo('presentacion')} />;
    }
    
    if (currentSection === 'presentacion') {
      return <Presentacion onNext={() => navigateTo('modulo-1')} />;
    }

    if (currentSection.startsWith('modulo-')) {
      const modId = parseInt(currentSection.split('-')[1]);
      const modulo = modulos.find(m => m.id === modId);
      
      if (!modulo) return <div>Módulo no encontrado</div>;

      const isLastModulo = modId === modulos.length;
      const nextSection = isLastModulo ? 'evaluacion' : `modulo-${modId + 1}`;

      return (
        <ModuloBase 
          modulo={modulo}
          isCompleted={modulosCompletados.includes(modId)}
          onComplete={handleModuloComplete}
          hideSiguiente={!modulosCompletados.includes(modId)}
          onNext={() => navigateTo(nextSection)}
        />
      );
    }

    if (currentSection === 'evaluacion') {
      return (
        <EvaluacionFinal 
          onComplete={() => {
            setIsEvaluacionCompleted(true);
            navigateTo('resultados');
          }}
          setCalificacion={setCalificacionFinal}
          setRespuestasUser={setRespuestasUser}
        />
      );
    }

    if (currentSection === 'resultados') {
      return (
        <Resultados 
          calificacion={calificacionFinal}
          respuestas={respuestasUser}
          reiniciar={reiniciarEvaluacion}
        />
      );
    }

    return <div>Sección no encontrada</div>;
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#F8F7F4]">
      {/* Sidebar fijo a la izquierda */}
      <Sidebar 
        currentSection={currentSection} 
        navigateTo={navigateTo}
        modulosCompletados={modulosCompletados}
        isEvaluacionCompleted={isEvaluacionCompleted}
      />
      
      {/* Contenido Principal */}
      <div className="flex-1 flex flex-col min-w-0 md:h-screen md:overflow-y-auto w-full relative">
        <Header 
          currentSection={currentSection}
          modulosCompletados={modulosCompletados}
          isEvaluacionCompleted={isEvaluacionCompleted}
        />
        
        <main className="flex-1 relative">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;