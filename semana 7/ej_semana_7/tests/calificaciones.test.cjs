const test = require('node:test');
const assert = require('node:assert/strict');
const {
  inicializarCalificaciones, subirNota, bajarNota, añadirAsignatura,
  borrarAsignatura, calcularMedia, resetearNotas,
} = require('../utils/CalificacionUtils.ts');

const curso = { id: '1DAM', nombre: '1º DAM', asignaturas: ['Programación', 'Entornos'] };

test('inicializa todas las notas a cero', () => {
  assert.deepEqual(inicializarCalificaciones(curso), [
    { asignatura: 'Programación', nota: 0 },
    { asignatura: 'Entornos', nota: 0 },
  ]);
});

test('sube y baja sin mutar ni superar los límites', () => {
  const inicial = inicializarCalificaciones(curso);
  const subida = subirNota(inicial, 'Programación');
  assert.equal(inicial[0].nota, 0);
  assert.equal(subida[0].nota, 1);
  assert.equal(bajarNota(subida, 'Programación')[0].nota, 0);
  assert.equal(bajarNota(inicial, 'Programación'), inicial);
  assert.equal(subirNota(inicial, 'Inexistente'), inicial);
  const diez = [{ asignatura: 'Programación', nota: 10 }];
  assert.equal(subirNota(diez, 'Programación'), diez);
});

test('añade y elimina sin duplicados ni mutaciones', () => {
  const inicial = inicializarCalificaciones(curso);
  const añadida = añadirAsignatura(inicial, 'Móviles');
  assert.equal(inicial.length, 2);
  assert.deepEqual(añadida[2], { asignatura: 'Móviles', nota: 0 });
  assert.equal(añadirAsignatura(añadida, 'Móviles'), añadida);
  assert.equal(borrarAsignatura(añadida, 'Inexistente'), añadida);
  assert.deepEqual(borrarAsignatura(añadida, 'Móviles'), inicial);
});

test('calcula la media y reinicia las notas conservando asignaturas', () => {
  const notas = [{ asignatura: 'A', nota: 5 }, { asignatura: 'B', nota: 8 }, { asignatura: 'C', nota: 6 }];
  assert.equal(calcularMedia([]), 0);
  assert.equal(calcularMedia(notas), 6.33);
  assert.deepEqual(resetearNotas(notas).map((item) => item.nota), [0, 0, 0]);
  assert.equal(notas[0].nota, 5);
});
