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

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigateTo = (section) => {
    window.scrollTo(0, 0);
    setCurrentSection(section);
    setIsMobileMenuOpen(false); // Close menu on navigation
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
    <div className="flex flex-col min-h-screen bg-[#F5F1F2] text-[#2C254D]">
      
      {/* Botón Menu Móvil Flotante */}
      <button 
        className="md:hidden fixed bottom-4 right-4 z-50 bg-[#7B1E3A] hover:bg-[#922B4A] text-white p-4 rounded-full shadow-lg transition-colors"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <span className="sr-only">Toggle Menu</span>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      <div className="flex flex-1 relative overflow-hidden md:p-4">
        {/* Sidebar Responsive */}
        <div className={`
          absolute z-[60] h-full rounded-r-3xl md:h-auto md:rounded-3xl transition-transform duration-300 ease-in-out md:static md:translate-x-0 overflow-hidden
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <Sidebar 
            currentSection={currentSection} 
            navigateTo={navigateTo}
            modulosCompletados={modulosCompletados}
            isEvaluacionCompleted={isEvaluacionCompleted}
            onClose={() => setIsMobileMenuOpen(false)}
          />
        </div>
        
        {/* Overlay en Móvil */}
        {isMobileMenuOpen && (
          <div 
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-[55]"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Contenido Principal */}
        <div className="flex-1 flex flex-col min-w-0 md:h-[calc(100vh-2rem)] md:overflow-y-auto w-full relative">
          <Header 
            currentSection={currentSection}
            modulosCompletados={modulosCompletados}
            isEvaluacionCompleted={isEvaluacionCompleted}
          />
          
          <main className="flex-1 relative pb-20 md:pb-0">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;