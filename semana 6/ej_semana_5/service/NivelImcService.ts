import datos from '../data/imc.json';
import type { NivelImc, NivelesImc } from '../model/NivelImc';

export const NIVELES_IMC: NivelesImc = datos;

export function getNivel(imc: number): NivelImc {
  const nivel = NIVELES_IMC.find(
    ({ extremoInferior, extremoSuperior }) => imc >= extremoInferior && imc <= extremoSuperior,
  );
  if (!nivel) throw new Error('Nivel de IMC no encontrado');
  return nivel;
}
