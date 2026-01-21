
import React, { useMemo, useRef, useState, useEffect, useCallback } from 'react';
import { VectorObject, Vector2D } from '../types';

interface Props {
  vectors: VectorObject[];
  height?: number;
  gridSize?: number;
  showComponents?: boolean;
  onVectorChange?: (id: string, newTip: Vector2D) => void;
  interactive?: boolean;
  highlightPart?: 'magnitude' | 'direction' | 'sense' | 'origin' | 'relationship' | null;
}

const VectorVisualizer: React.FC<Props> = ({ 
  vectors, 
  height = 500, 
  gridSize = 40,
  showComponents = false,
  onVectorChange,
  interactive = false,
  highlightPart = null
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [svgSize, setSvgSize] = useState({ width: 800, height: 500 });

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setSvgSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height
        });
      }
    });
    if (svgRef.current) observer.observe(svgRef.current);
    return () => observer.disconnect();
  }, []);

  const centerX = svgSize.width / 2;
  const centerY = svgSize.height / 2;

  const handlePointerDown = (id: string, e: React.PointerEvent) => {
    if (!interactive) return;
    const target = e.target as Element;
    target.setPointerCapture(e.pointerId);
    setDraggingId(id);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingId || !onVectorChange || !svgRef.current) return;
    
    const rect = svgRef.current.getBoundingClientRect();
    // Cálculo preciso ignorando el scroll y centrado en el eje
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;
    
    const gridX = Math.round((rawX - centerX) / gridSize);
    const gridY = Math.round((centerY - rawY) / gridSize);
    
    onVectorChange(draggingId, { x: gridX, y: gridY });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (draggingId) {
      const target = e.target as Element;
      target.releasePointerCapture(e.pointerId);
      setDraggingId(null);
    }
  };

  const gridLines = useMemo(() => {
    const lines = [];
    const step = gridSize;
    for (let x = centerX % step; x <= svgSize.width; x += step) {
      lines.push(<line key={`v-${x}`} x1={x} y1={0} x2={x} y2={svgSize.height} stroke="#1e293b" strokeWidth="0.5" />);
    }
    for (let y = centerY % step; y <= svgSize.height; y += step) {
      lines.push(<line key={`h-${y}`} x1={0} y1={y} x2={svgSize.width} y2={y} stroke="#1e293b" strokeWidth="0.5" />);
    }
    return lines;
  }, [svgSize, gridSize, centerX, centerY]);

  return (
    <div className="relative w-full h-full bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
      <svg 
        ref={svgRef}
        width="100%" 
        height={height} 
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className={`${interactive ? 'cursor-crosshair' : 'cursor-default'} select-none touch-none`}
      >
        {gridLines}
        <line x1={0} y1={centerY} x2={svgSize.width} y2={centerY} stroke="#334155" strokeWidth="2" />
        <line x1={centerX} y1={0} x2={centerX} y2={svgSize.height} stroke="#334155" strokeWidth="2" />

        <defs>
          {vectors.map(v => (
            <marker
              key={`arrow-${v.id}`}
              id={`arrowhead-${v.id}`}
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon 
                points="0 0, 10 3.5, 0 7" 
                fill={highlightPart === 'sense' ? '#facc15' : v.color} 
                className="transition-colors duration-300"
              />
            </marker>
          ))}
        </defs>

        {/* Línea de relación para Equipolentes/Paralelos */}
        {highlightPart === 'relationship' && vectors.length > 1 && (
          <line 
            x1={centerX + vectors[0].tip.x * gridSize} 
            y1={centerY - vectors[0].tip.y * gridSize}
            x2={centerX + vectors[1].tip.x * gridSize} 
            y2={centerY - vectors[1].tip.y * gridSize}
            stroke="#6366f1" strokeWidth="1" strokeDasharray="4,4" opacity="0.5"
          />
        )}

        {vectors.map(v => {
          const startX = centerX + v.origin.x * gridSize;
          const startY = centerY - v.origin.y * gridSize;
          const endX = centerX + v.tip.x * gridSize;
          const endY = centerY - v.tip.y * gridSize;
          const mag = Math.sqrt(Math.pow(v.tip.x - v.origin.x, 2) + Math.pow(v.tip.y - v.origin.y, 2));

          return (
            <g key={v.id}>
              {/* Resaltado de Dirección (Ángulo) */}
              {highlightPart === 'direction' && (
                <path 
                  d={`M ${startX + 30} ${startY} A 30 30 0 0 0 ${startX + 30 * Math.cos(Math.atan2(-(endY-startY), endX-startX))} ${startY + 30 * Math.sin(Math.atan2(-(endY-startY), endX-startX))}`}
                  fill="none" stroke="#facc15" strokeWidth="2" opacity="0.8"
                />
              )}

              {/* Componentes */}
              {showComponents && (
                <g className="opacity-20">
                  <line x1={startX} y1={startY} x2={endX} y2={startY} stroke={v.color} strokeWidth="2" strokeDasharray="4,4" />
                  <line x1={endX} y1={startY} x2={endX} y2={endY} stroke={v.color} strokeWidth="2" strokeDasharray="4,4" />
                </g>
              )}

              {/* Cuerpo del Vector */}
              <line
                x1={startX} y1={startY} x2={endX} y2={endY}
                stroke={highlightPart === 'magnitude' || highlightPart === 'direction' ? '#facc15' : v.color}
                strokeWidth={highlightPart === 'magnitude' ? "8" : "4"}
                markerEnd={`url(#arrowhead-${v.id})`}
                className="transition-all duration-300"
              />

              {/* Punto de Origen */}
              <circle 
                cx={startX} cy={startY} r={highlightPart === 'origin' ? 8 : 4} 
                fill={highlightPart === 'origin' ? '#facc15' : 'white'} 
                className="transition-all duration-300"
              />

              {/* Punto interactivo */}
              {interactive && (
                <circle
                  cx={endX} cy={endY} r={14}
                  fill={v.color}
                  fillOpacity="0.2"
                  className="cursor-grab active:cursor-grabbing hover:fill-opacity-50 transition-all"
                  onPointerDown={(e) => handlePointerDown(v.id, e)}
                />
              )}

              {/* Etiqueta */}
              <g transform={`translate(${endX + 12}, ${endY - 24})`}>
                <rect width="65" height="22" rx="6" fill="#1e293b" stroke={v.color} strokeWidth="1" opacity="0.95" />
                <text x="32" y="15" fill="white" className="text-[10px] font-bold font-mono" textAnchor="middle">
                  {v.label}: {mag.toFixed(1)}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default VectorVisualizer;
