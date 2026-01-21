
import React, { useRef, useState, useEffect } from 'react';
import { VectorObject, Vector2D, SlideId } from '../types';

interface Props {
  vectors: VectorObject[];
  onVectorChange: (id: string, newTip: Vector2D) => void;
  showComponents?: boolean;
  mode: SlideId;
}

const VectorCanvas: React.FC<Props> = ({ vectors, onVectorChange, showComponents, mode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [dragging, setDragging] = useState<string | null>(null);

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setSize({
          w: containerRef.current.clientWidth,
          h: containerRef.current.clientHeight
        });
      }
    };
    window.addEventListener('resize', updateSize);
    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const centerX = size.w / 2;
  const centerY = size.h / 2;
  const scale = 45;

  const toPx = (v: Vector2D) => ({
    x: centerX + v.x * scale,
    y: centerY - v.y * scale
  });

  const fromPx = (px: number, py: number) => ({
    x: Math.round((px - centerX) / scale),
    y: Math.round((centerY - py) / scale)
  });

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const rect = containerRef.current!.getBoundingClientRect();
    const newCoords = fromPx(e.clientX - rect.left, e.clientY - rect.top);
    onVectorChange(dragging, newCoords);
  };

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full relative"
      onPointerMove={handlePointerMove}
      onPointerUp={() => setDragging(null)}
    >
      <svg width="100%" height="100%" className="overflow-visible">
        {/* Ejes con Estilo Profesional */}
        <line x1={0} y1={centerY} x2={size.w} y2={centerY} stroke="#1e293b" strokeWidth="1" />
        <line x1={centerX} y1={0} x2={centerX} y2={size.h} stroke="#1e293b" strokeWidth="1" />

        <defs>
          <marker id="prof-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
          </marker>
        </defs>

        {vectors.map(v => {
          const start = toPx(v.origin);
          const end = toPx(v.tip);
          const mag = Math.sqrt(Math.pow(v.tip.x - v.origin.x, 2) + Math.pow(v.tip.y - v.origin.y, 2));
          const angle = Math.atan2(v.tip.y - v.origin.y, v.tip.x - v.origin.x) * (180 / Math.PI);

          return (
            <g key={v.id}>
              {/* Proyecciones de Componentes Rectangulares */}
              {showComponents && (
                <g>
                  <line 
                    x1={start.x} y1={start.y} x2={end.x} y2={start.y} 
                    stroke="#475569" strokeWidth="1" strokeDasharray="6,4" 
                  />
                  <line 
                    x1={end.x} y1={start.y} x2={end.x} y2={end.y} 
                    stroke="#475569" strokeWidth="1" strokeDasharray="6,4" 
                  />
                  {/* Etiquetas de componentes */}
                  <text x={(start.x + end.x)/2} y={start.y + 18} fill="#94a3b8" fontSize="10" fontWeight="bold" textAnchor="middle" className="font-mono">
                    Vx: {(v.tip.x - v.origin.x).toFixed(1)}
                  </text>
                  <text x={end.x + 10} y={(start.y + end.y)/2} fill="#94a3b8" fontSize="10" fontWeight="bold" className="font-mono">
                    Vy: {(v.tip.y - v.origin.y).toFixed(1)}
                  </text>
                </g>
              )}

              {/* El Vector Principal */}
              <line 
                x1={start.x} y1={start.y} x2={end.x} y2={end.y}
                stroke={v.color} strokeWidth="3"
                markerEnd="url(#prof-arrow)"
                style={{ color: v.color }}
                className="transition-all duration-300"
              />

              {/* Nodo de Origen */}
              <circle cx={start.x} cy={start.y} r="4" fill="#0f172a" stroke={v.color} strokeWidth="2" />

              {/* Área de Interacción de la Punta */}
              <circle 
                cx={end.x} cy={end.y} r="24" 
                fill="transparent" 
                className="cursor-pointer"
                onPointerDown={() => setDragging(v.id)}
              />
              <circle cx={end.x} cy={end.y} r="6" fill={v.color} fillOpacity="0.1" className="pointer-events-none" />
              <circle cx={end.x} cy={end.y} r="2" fill="white" className="pointer-events-none" />

              {/* Etiqueta de Información del Vector */}
              <g transform={`translate(${end.x + 15}, ${end.y - 15})`}>
                <rect width="100" height="42" rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="1" className="shadow-2xl" />
                <text x="10" y="16" fontSize="10" fontWeight="800" fill="white" className="uppercase tracking-widest">{v.label}</text>
                <text x="10" y="32" fontSize="11" fontWeight="bold" fill={v.color} className="font-mono">MOD: {mag.toFixed(2)}</text>
              </g>

              {/* Visualizador de Ángulo θ */}
              {mode === SlideId.COMPONENTES && (
                <g>
                  <path 
                    d={`M ${start.x + 35} ${start.y} A 35 35 0 0 0 ${start.x + 35 * Math.cos(-angle * Math.PI / 180)} ${start.y + 35 * Math.sin(-angle * Math.PI / 180)}`}
                    fill="none" stroke="#3b82f6" strokeWidth="2" strokeOpacity="0.4"
                  />
                  <text x={start.x + 40} y={start.y - 12} fill="#3b82f6" fontSize="14" fontWeight="800" className="italic">θ</text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default VectorCanvas;
