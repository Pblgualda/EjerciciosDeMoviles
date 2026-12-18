import { CURSOS, type Curso } from '../model/model';

export function getCurso(id: string): Curso {
  const curso = CURSOS.find((elemento) => elemento.id === id);
  if (!curso) throw new Error('Curso no encontrado');
  return curso;
}
