import { consultarApiNationalize } from '../api/NationalizeApi';
import { consultarNombrePais } from '../api/WorldbankApi';
import { getNombreCache, ponerNombreCache } from '../cache/NombresCache';
import type { Paises } from '../model/Pais';

export async function obtenerProbabilidades(nombre: string): Promise<Paises> {
  const consulta = nombre.trim();
  if (!consulta) throw new Error('El nombre está vacío');

  try {
    return await getNombreCache(consulta);
  } catch {
    // Si no hay datos válidos en caché, se consultan las API.
  }

  const paises = await consultarApiNationalize(consulta);
  // Ejercicio 25: las consultas de nombres de países son independientes.
  const completos = await Promise.all(paises.map(async (pais) => ({
    ...pais,
    nombre: await consultarNombrePais(pais.id),
  })));
  try {
    await ponerNombreCache(consulta, completos);
  } catch (error) {
    console.warn('No se pudo guardar la consulta en caché', error);
  }
  return completos;
}
