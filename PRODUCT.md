# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Cualquier persona que busca trabajo, de cualquier nivel y sector. Llega a menudo desde Google, a través de una guía (CV sin experiencia, CV para FP, CV para hostelería, CV ATS, perfil profesional, carta de presentación), y quiere salir con un CV listo para enviar.

El mercado principal es España (contenido en español por defecto); también hay interfaz, ejemplo y guías en inglés.

## Product Purpose

ProCVX es un creador de currículum en el navegador: se escribe en un editor, se ve el CV A4 en tiempo real y se exporta a PDF con la impresión del navegador.

El éxito se mide en cuatro cosas, sin un orden fijado:

- El usuario termina su CV y exporta el PDF.
- Las guías atraen visitas desde Google.
- Algunos usuarios donan (Buy Me a Coffee), sin que eso estorbe al uso.
- El proyecto sirve como portfolio del autor, Raniell Alvis, ante empresas: su calidad técnica es parte del producto.

## Positioning

Privacidad real por arquitectura: no hay servidor ni base de datos, y el CV nunca sale del dispositivo. No es una promesa de política, es cómo está construido.

Además: plantilla pensada para filtros ATS, funciona sin conexión (PWA) y se puede guardar y recuperar el CV como archivo JSON.

## Operating Context

- Se usa en escritorio y en móvil. En móvil se alterna entre "Editar" y "Vista previa", y la hoja A4 se escala.
- La primera visita muestra un CV de ejemplo para que la vista previa no esté vacía.
- El PDF sale del diálogo de impresión del navegador (A4, márgenes 18 × 16 mm). El README explica cómo configurarlo.
- Los datos se guardan solos en `localStorage`; para cambiar de dispositivo se exporta e importa un JSON.
- Publicado en procvx.com con Cloudflare Pages. Métricas con Cloudflare Web Analytics, sin cookies.

## Capabilities and Constraints

- **Innegociable:** los datos del CV se quedan en el navegador. Sin backend, sin cuentas que guarden el CV en un servidor.
- **Innegociable:** lo que se exporta debe leerse bien en los filtros ATS de las empresas.
- Secciones: datos personales, perfil, experiencia, proyectos, voluntariado, formación, certificaciones, habilidades, competencias y idiomas. Se activan, desactivan y reordenan.
- 3 plantillas (Moderno, Minimalista, Clásico) y 4 temas de color. Interfaz bilingüe ES/EN.
- Sitio estático sin paso de build: HTML, CSS y JavaScript sin framework. Todo alojado en el propio proyecto (fuentes, iconos, librerías).
- CSP estricta: sin scripts ni estilos en línea; solo se permite Cloudflare Web Analytics como origen externo.
- **Decisión abierta:** que sea siempre gratis y sin registro no está fijado como regla. Hoy lo es, y la web lo anuncia ("gratis", "sin registro").

## Brand Commitments

- Nombre: ProCVX. Dominio: procvx.com.
- La web promete en su copy: gratis, sin registro, 100 % privado.

## Evidence on Hand

- CV de ejemplo en ES y EN (`sample-data.js`).
- 11 guías publicadas: 6 en `guias/` y 5 en `en/guides/`.
- No hay testimonios, cifras de usuarios ni menciones de prensa. No inventarlos.

## Product Principles

1. La privacidad no se negocia: cualquier función nueva funciona sin enviar el CV a ningún servidor.
2. El CV exportado es el producto: si algo mejora la interfaz pero empeora el PDF o su lectura por un ATS, no entra.
3. Del primer clic al PDF sin fricción: nada se interpone entre el usuario y su CV terminado, tampoco las donaciones.
4. Calidad visible: el código y la interfaz deben poder enseñarse como muestra de trabajo profesional.
