# Librerías de terceros (alojadas localmente)

| Librería | Versión | Licencia | Archivo |
|---|---|---|---|
| [Lucide](https://lucide.dev) | 1.63.0 | ISC | `icons.js` (solo los iconos usados) |
| [SortableJS](https://sortablejs.github.io/Sortable/) | 1.15.7 | MIT | `Sortable.min.js` |

Se sirven desde el propio sitio (sin CDN) para que una actualización externa no pueda romper la web.

**Iconos:** `icons.js` se genera con `node tools/build-icons.js` a partir del paquete `lucide`
(dependencia de desarrollo con versión fija en `package.json`, que no se publica) e incluye solo los
iconos que aparecen como `data-lucide="..."` en el código: unos 9 KB en lugar de ~460 KB. Al usar un
icono nuevo, ejecuta `npm install` y vuelve a ejecutar el script. Para actualizar Lucide, cambia su
versión en `package.json`, ejecuta `npm install` y regenera `icons.js`. SortableJS se actualiza reemplazando `Sortable.min.js`.
