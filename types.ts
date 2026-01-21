
export interface Vector2D {
  x: number;
  y: number;
}

export interface VectorObject {
  id: string;
  origin: Vector2D;
  tip: Vector2D;
  color: string;
  label: string;
  isSecondary?: boolean;
}

export enum SlideId {
  DEFINICION = 'definicion',
  COMPONENTES = 'componentes',
  EQUIPOLENTES = 'equipollentes',
  PARALELOS = 'paralelos',
  OPUESTOS = 'opuestos'
}
