
import React, { useState, useMemo } from 'react';
import { SlideId, VectorObject, Vector2D } from './types';
import VectorCanvas from './components/VectorCanvas';

const App: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [vectorA, setVectorA] = useState<VectorObject>({
    id: 'A', origin: {x: 0, y: 0}, tip: {x: 4, y: 3}, color: '#3b82f6', label: 'Vector V'
  });

  const steps = [
    { 
      id: SlideId.DEFINICION, 
      title: '01. Definición Matemática', 
      subtitle: 'Entidades Orientadas',
      content: 'Un vector es una herramienta geométrica utilizada para representar magnitudes físicas que no pueden definirse únicamente por un número escalar.',
      points: [
        'Módulo: Representa la intensidad o tamaño de la magnitud.',
        'Dirección: Definida por la recta que contiene al vector.',
        'Sentido: Indicado por la punta de la flecha.',
        'Origen: Punto exacto de aplicación de la fuerza o fenómeno.'
      ]
    },
    { 
      id: SlideId.COMPONENTES, 
      title: '02. Componentes Rectangulares', 
      subtitle: 'Proyecciones Ortogonales',
      content: 'En el plano cartesiano, todo vector puede ser descompuesto en sus proyecciones sobre los ejes perpendiculares X e Y.',
      points: [
        'Componente X (Horizontal): Calculada mediante el coseno.',
        'Componente Y (Vertical): Calculada mediante el seno.',
        'Magnitud: Se obtiene mediante el Teorema de Pitágoras.',
        'Dirección: Determinada por el ángulo theta (θ).'
      ]
    },
    { 
      id: SlideId.EQUIPOLENTES, 
      title: '03. Vectores Equipolentes', 
      subtitle: 'Propiedades de Igualdad',
      content: 'Dos vectores se consideran equipolentes si comparten idéntico módulo, dirección y sentido, independientemente de su ubicación espacial.',
      points: [
        'Son físicamente intercambiables en sistemas ideales.',
        'Se obtienen mediante una traslación pura sin rotación.',
        'La relación de equipolencia es reflexiva y transitiva.'
      ]
    },
    { 
      id: SlideId.PARALELOS, 
      title: '04. Vectores Paralelos', 
      subtitle: 'Relaciones Lineales',
      content: 'Vectores cuyas rectas de soporte nunca se intersecan por mantener la misma pendiente angular constante.',
      points: [
        'Misma dirección (ángulo de inclinación idéntico).',
        'Pueden poseer diferentes módulos (tamaños).',
        'Sus sentidos pueden ser iguales o contrarios.'
      ]
    },
    { 
      id: SlideId.OPUESTOS, 
      title: '05. Vectores Opuestos', 
      subtitle: 'Simetría Central',
      content: 'Dos vectores son opuestos cuando presentan el mismo módulo y dirección, pero sus sentidos son exactamente inversos (180° de diferencia).',
      points: [
        'Su suma vectorial es siempre el vector nulo (cero).',
        'Representan fuerzas en equilibrio o procesos inversos.',
        'Mantienen la misma línea de acción física.'
      ]
    },
  ];

  const currentStep = steps[activeStepIndex];

  const nextSlide = () => {
    if (activeStepIndex < steps.length - 1) setActiveStepIndex(activeStepIndex + 1);
  };

  const prevSlide = () => {
    if (activeStepIndex > 0) setActiveStepIndex(activeStepIndex - 1);
  };

  const activeVectors = useMemo((): VectorObject[] => {
    switch (currentStep.id) {
      case SlideId.DEFINICION:
      case SlideId.COMPONENTES:
        return [vectorA];
      case SlideId.EQUIPOLENTES:
        return [
          { ...vectorA, id: 'e1', origin: {x: -3, y: 2}, label: 'u' },
          { ...vectorA, id: 'e2', origin: {x: 2, y: -2}, label: 'v' }
        ];
      case SlideId.PARALELOS:
        return [
          { id: 'p1', origin: {x: -4, y: 1}, tip: {x: -1, y: 3}, color: '#3b82f6', label: 'a' },
          { id: 'p2', origin: {x: -2, y: -3}, tip: {x: 4, y: 1}, color: '#3b82f6', label: 'b' }
        ];
      case SlideId.OPUESTOS:
        return [
          { id: 'o1', origin: {x: 0, y: 0}, tip: {x: 3, y: 3}, color: '#3b82f6', label: 'v' },
          { id: 'o2', origin: {x: 0, y: 0}, tip: {x: -3, y: -3}, color: '#f43f5e', label: '-v' }
        ];
      default: return [vectorA];
    }
  }, [currentStep.id, vectorA]);

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 text-slate-200 overflow-hidden font-sans">
      {/* Barra de Progreso Discreta */}
      <div className="flex w-full px-12 pt-8 gap-2">
        {steps.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 flex-1 rounded-full transition-all duration-500 ${
              i <= activeStepIndex ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-slate-800'
            }`}
          />
        ))}
      </div>

      {/* Header de la Diapositiva */}
      <header className="px-12 py-6 flex justify-between items-end border-b border-slate-900">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight">{currentStep.title}</h1>
          <p className="text-blue-400 font-bold text-xs uppercase tracking-[0.3em] mt-2">{currentStep.subtitle}</p>
        </div>
        <div className="text-slate-600 font-mono text-sm tracking-widest pb-1">
          SLIDE <span className="text-blue-500 font-bold">0{activeStepIndex + 1}</span> / 05
        </div>
      </header>

      {/* Cuerpo de la Diapositiva */}
      <main className="flex-1 flex overflow-hidden">
        {/* Lado Izquierdo: Visualización Técnica */}
        <div className="flex-[3] relative bg-slate-950 canvas-grid">
          <VectorCanvas 
            vectors={activeVectors} 
            onVectorChange={(_, tip) => setVectorA(v => ({...v, tip}))}
            showComponents={currentStep.id === SlideId.COMPONENTES}
            mode={currentStep.id}
          />
          
          <div className="absolute top-6 left-6 flex items-center gap-3 px-4 py-2 bg-slate-900/80 backdrop-blur border border-slate-800 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Interactive Plot Active</span>
          </div>
        </div>

        {/* Lado Derecho: Contenido Académico */}
        <div className="flex-1 p-12 bg-slate-950 border-l border-slate-900 flex flex-col justify-between overflow-y-auto">
          <div key={activeStepIndex} className="slide-content-enter">
            <section className="mb-12">
              <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-4">Contexto Teórico</h3>
              <p className="text-slate-300 text-xl leading-relaxed font-light">
                {currentStep.content}
              </p>
            </section>

            <section>
              <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-6">Puntos de Análisis</h3>
              <ul className="space-y-6">
                {currentStep.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-5 group">
                    <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 group-hover:border-blue-500 transition-colors">
                      {idx + 1}
                    </div>
                    <span className="text-slate-400 text-sm font-medium leading-snug group-hover:text-white transition-colors">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="pt-10">
            <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 text-slate-500 text-xs leading-relaxed font-mono">
              // MOD: {currentStep.id.toUpperCase()}<br/>
              // STATUS: RENDER_SUCCESS<br/>
              // DATA_SOURCE: ANALYTICAL_GEOMETRY_V1
            </div>
          </div>
        </div>
      </main>

      {/* Controles de Navegación */}
      <footer className="px-12 py-8 bg-slate-950 border-t border-slate-900 flex justify-between items-center">
        <div className="flex gap-4">
          <button 
            onClick={prevSlide}
            disabled={activeStepIndex === 0}
            className={`px-8 py-3 rounded-xl font-bold text-sm tracking-widest uppercase transition-all flex items-center gap-3 border ${
              activeStepIndex === 0 
              ? 'text-slate-700 border-slate-900 cursor-not-allowed' 
              : 'text-slate-300 border-slate-800 hover:border-slate-600 hover:bg-slate-900'
            }`}
          >
            <i className="fas fa-arrow-left"></i> Anterior
          </button>
        </div>

        <div className="flex gap-6 items-center">
          <div className="flex gap-1.5">
            {steps.map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === activeStepIndex ? 'bg-blue-500' : 'bg-slate-800'}`}></div>
            ))}
          </div>
          <button 
            onClick={nextSlide}
            disabled={activeStepIndex === steps.length - 1}
            className={`nav-button px-10 py-3 rounded-xl font-bold text-sm tracking-widest uppercase flex items-center gap-3 ${
              activeStepIndex === steps.length - 1 
              ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
              : 'bg-blue-600 text-white shadow-[0_4px_20px_rgba(37,99,235,0.3)]'
            }`}
          >
            Siguiente <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
