
import React from 'react';

interface Props {
  title: string;
  description: string;
  children: React.ReactNode;
  theory?: React.ReactNode;
}

const SlideLayout: React.FC<Props> = ({ title, description, children, theory }) => {
  return (
    <div className="flex flex-col h-full animate-in fade-in zoom-in-95 duration-500">
      <header className="mb-8">
        <div className="inline-block px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-3">
          Módulo de Aprendizaje
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
          {title}
        </h2>
        <p className="text-lg text-slate-400 mt-2 max-w-3xl">
          {description}
        </p>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Visualizador (Izquierda) */}
        <div className="lg:col-span-8 group">
          <div className="p-1 bg-gradient-to-br from-slate-800 to-slate-950 rounded-[2rem] shadow-2xl transition-transform group-hover:scale-[1.01]">
            <div className="bg-slate-950 rounded-[1.8rem] overflow-hidden">
              {children}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between px-2">
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div> CENTRO (0,0)
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                <div className="w-2 h-2 rounded-full bg-slate-700"></div> REJILLA = 40px
              </div>
            </div>
          </div>
        </div>
        
        {/* Teoría (Derecha) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900/40 p-8 rounded-[2rem] border border-slate-800/60 backdrop-blur-xl h-full shadow-xl">
            <h3 className="text-white font-black uppercase tracking-tighter text-sm mb-6 flex items-center gap-3">
              <div className="w-1.5 h-4 bg-indigo-500 rounded-full"></div>
              Definición Técnica
            </h3>
            <div className="space-y-6 text-sm leading-relaxed text-slate-300">
              {theory}
            </div>
          </div>
          
          <div className="p-6 bg-indigo-600 rounded-[1.5rem] shadow-lg shadow-indigo-600/10">
            <p className="text-white text-xs font-bold leading-snug">
              Los vectores son esenciales para entender cómo se mueven los objetos en el espacio físico.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlideLayout;
