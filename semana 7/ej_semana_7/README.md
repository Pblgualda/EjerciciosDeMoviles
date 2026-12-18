# Mis notas

Aplicación de la semana 7 desarrollada con React Native, Expo y React Native Paper.

## Ejecución

Desde esta carpeta, con Node.js 22.13 o superior

```bash
npm install
npm start
```

Escanea el código QR con Expo Go o abre la aplicación en un emulador Android o iOS.

## Uso

Escribe el nombre y los apellidos, selecciona el curso y modifica las notas con los botones + y −. La papelera elimina una asignatura. El botón flotante permite añadir asignaturas o poner a cero las notas de las asignaturas actuales. Al cambiar de curso se inicializan las notas del nuevo curso.

Los datos se mantienen durante la sesión de la aplicación.

## Comprobaciones

```bash
npm run typecheck
node --test tests/calificaciones.test.cjs
```

Los cursos y asignaturas iniciales se leen desde data/asignaturas.json.
