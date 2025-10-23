interface EgresoPayload {
  latitudVisita: number;
  longitudVisita: number;
  fechaEgreso: string;
   observaciones?: string; // 👈 debe estar EXACTAMENTE así
   solventado: boolean;
}