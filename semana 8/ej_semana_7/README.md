# Consulta de nombres

Aplicación React Native con Expo y TypeScript para consultar los países asociados a un nombre mediante Nationalize y obtener sus nombres en español con el Banco Mundial.

## Ejecutar

Desde esta carpeta:

```sh
npm install
npm start
```

Abre el proyecto con Expo Go o pulsa `a` para un emulador Android configurado. Escribe un nombre, por ejemplo «Juan», y pulsa Consultar. Se necesita conexión a Internet para las consultas que aún no estén guardadas.

## Funcionamiento

- Los componentes usan controles de React Native y estilos propios.
- Nationalize devuelve códigos y probabilidades. El Banco Mundial proporciona los nombres en español y Flags API sirve las banderas.
- Las consultas de países se ejecutan en paralelo con `Promise.all` (ampliación 25).
- Async Storage guarda los resultados por nombre normalizado para reutilizarlos en consultas posteriores.
- Durante la consulta se bloquea el formulario y se muestra un indicador. Los errores aparecen en una alerta.

Para comprobar los tipos, ejecuta `npm run typecheck`.

## Respuestas sobre las API

En el ejercicio 6, la consulta a Nationalize con «juan» devolvió un objeto con
`name`, `count` y `country`. Cada elemento de `country` contiene
`country_id` y `probability`. El modelo de la aplicación transforma estos
campos en `id` y `probabilidad`.

En el ejercicio 16, la respuesta del Banco Mundial para ES fue una lista de
dos elementos. El primero contiene los metadatos de paginación y el segundo
contiene los datos del país. La ruta al nombre es `data[1][0].name`, que
devolvió «España» en la consulta realizada.

Para el ejercicio 14, una URL de ejemplo es
`https://flagsapi.com/ES/flat/64.png`. El componente sustituye ES por el
código del país recibido.
