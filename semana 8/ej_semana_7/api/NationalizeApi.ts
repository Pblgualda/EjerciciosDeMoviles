import axios from 'axios';
import type { Paises } from '../model/Pais';

type NationalizeResponse = {
  name: string;
  country: Array<{ country_id: string; probability: number }>;
};

export async function consultarApiNationalize(nombre: string): Promise<Paises> {
  const { data } = await axios.get<NationalizeResponse>('https://api.nationalize.io/', {
    params: { name: nombre },
    timeout: 15000,
  });
  if (!Array.isArray(data.country)) {
    throw new Error('La respuesta de Nationalize no es válida');
  }
  return data.country.map(({ country_id, probability }) => ({
    id: country_id,
    probabilidad: probability,
    nombre: '',
  }));
}
