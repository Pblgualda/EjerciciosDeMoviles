import type { Asignatura, Calificaciones, Curso } from '../model/model';

export function inicializarCalificaciones(curso: Curso): Calificaciones {
  return curso.asignaturas.map((asignatura) => ({ asignatura, nota: 0 }));
}

function modificarNota(
  calificaciones: Calificaciones,
  asignatura: Asignatura,
  cambio: number,
): Calificaciones {
  const actual = calificaciones.find((item) => item.asignatura === asignatura);
  if (!actual) return calificaciones;
  const nota = Math.max(0, Math.min(10, actual.nota + cambio));
  if (nota === actual.nota) return calificaciones;
  return calificaciones.map((item) =>
    item.asignatura === asignatura ? { ...item, nota } : item,
  );
}

export function subirNota(calificaciones: Calificaciones, asignatura: Asignatura): Calificaciones {
  return modificarNota(calificaciones, asignatura, 1);
}

export function bajarNota(calificaciones: Calificaciones, asignatura: Asignatura): Calificaciones {
  return modificarNota(calificaciones, asignatura, -1);
}

export function añadirAsignatura(calificaciones: Calificaciones, nombre: Asignatura): Calificaciones {
  if (calificaciones.some((item) => item.asignatura === nombre)) return calificaciones;
  return [...calificaciones, { asignatura: nombre, nota: 0 }];
}

export function borrarAsignatura(calificaciones: Calificaciones, nombre: Asignatura): Calificaciones {
  if (!calificaciones.some((item) => item.asignatura === nombre)) return calificaciones;
  return calificaciones.filter((item) => item.asignatura !== nombre);
}

export function calcularMedia(calificaciones: Calificaciones): number {
  if (calificaciones.length === 0) return 0;
  const suma = calificaciones.reduce((total, item) => total + item.nota, 0);
  return Number((suma / calificaciones.length).toFixed(2));
}

export function resetearNotas(calificaciones: Calificaciones): Calificaciones {
  return calificaciones.map((item) => ({ ...item, nota: 0 }));
}
