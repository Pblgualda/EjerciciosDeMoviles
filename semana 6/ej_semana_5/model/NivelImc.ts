export type NivelImc = {
  id: number;
  categoria: string;
  extremoInferior: number;
  extremoSuperior: number;
  consejo: string;
  color: string;
};

export type NivelesImc = NivelImc[];
