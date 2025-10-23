export interface Visita {
longitud: number;
latitud: number;
  idVisita?: number;
  
  // CORRECCIÓN: Permite 'number', 'undefined' (por el ?) o 'null'
  idCliente?: number | null; 
  
  // CORRECCIÓN: Aplica la misma lógica al idEmpleado
  idEmpleado?: number | null; 
  
  fechaVisita: string;       // ISO string
  fechaReporte?: string;
  incidencia: string;
  observaciones?: string;
  solventado?: boolean;
  fechaSolucion?: string;
  prioridad?: number;
  costoServicio?: number;
  fechaCreacion?: string;
  // campos auxiliares (opcionales) para mostrar en UI
  clienteNombre?: string;
  empleadoNombre?: string;
  latitudVisita?: number;    
  longitudVisita?: number;
  cliente?:string;
  empleado?:string;
}