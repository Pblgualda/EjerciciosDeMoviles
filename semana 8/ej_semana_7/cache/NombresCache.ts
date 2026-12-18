import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Paises } from '../model/Pais';

const clave = (nombre: string) => `nombres:v1:${nombre.trim().toLocaleLowerCase('es')}`;

export async function ponerNombreCache(nombre: string, paises: Paises): Promise<void> {
  await AsyncStorage.setItem(clave(nombre), JSON.stringify(paises));
}

export async function getNombreCache(nombre: string): Promise<Paises> {
  const valor = await AsyncStorage.getItem(clave(nombre));
  if (valor === null) throw new Error('No se encuentra el nombre en el Async Storage');
  const paises: unknown = JSON.parse(valor);
  if (!Array.isArray(paises) || !paises.every((p) =>
    p && typeof p.id === 'string' && typeof p.nombre === 'string' &&
    typeof p.probabilidad === 'number')) {
    throw new Error('Los datos guardados no son válidos');
  }
  return paises as Paises;
}
