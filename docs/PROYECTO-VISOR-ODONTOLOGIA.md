# Visor anatómico 3D para Odontología: integración en el portafolio

Fecha de revisión: 17 de diciembre de 2026.

## Rutas y alcance

- Ficha del portafolio: `/proyectos/visor-anatomico-odontologia/`.
- Aplicación funcional existente: `https://felipeflores.tech/odontologia3D/`.
- Repositorio de la aplicación: https://github.com/ffelipev2/odontologia3D.

La aplicación pertenece a un repositorio independiente y no se encuentra en este checkout. Esta incorporación no crea, copia ni modifica archivos en `/odontologia3D/`. El botón «Explorar visor 3D» utiliza su URL HTTPS publicada. La ficha se incorpora como primera entrada de `data/projects.json`, por lo que se genera en portada, catálogo y menús comunes.

## Evidencia técnica

Se revisaron el README del repositorio y estos archivos servidos por la aplicación publicada:

- `index.html`: HTML, CSS, módulos ES y mapa de importación local de Three.js.
- `js/main.js`: escena WebGL, OrbitControls, encuadre, controles y restauración de vistas por modelo durante la sesión.
- `js/core/loader.js`: GLTFLoader, MeshoptDecoder, OBJLoader, MTLLoader y STLLoader; descarga con progreso y cancelación.
- `js/core/ui.js`: catálogo, información y paneles adaptados a móvil.
- `js/core/framing.js`: cálculo del encuadre de cámara.
- `js/data/models.json`: cinco entradas, dos mandíbulas, cráneo, humano y diente.
- `css/style.css`: interfaz y puntos de adaptación del visor.

Se verificó Three.js r160 tanto en el README como en el valor 160 exportado como REVISION por el módulo publicado. No se atribuyen React, backend, bases de datos, anotaciones anatómicas, validación clínica ni resultados de aprendizaje que no estén documentados.

## Capturas reales

Las tres capturas se tomaron en el navegador desde la aplicación publicada, una vez cargados y renderizados los modelos. No se utilizaron imágenes genéricas ni generadas por IA.

| Captura | Original JPEG | WebP 1600 × 764 |
| --- | ---: | ---: |
| Mandíbula 1 | 72.327 bytes | 30.600 bytes |
| Mandíbula 2 con textura | 69.739 bytes | 28.758 bytes |
| Cráneo | 63.149 bytes | 25.054 bytes |

Los originales tienen 1920 × 917 píxeles. Las copias WebP se redujeron sin recortar la interfaz. El total de las tres copias optimizadas es 84.412 bytes. La portada y los metadatos sociales usan la captura de Mandíbula 2. Las galerías permiten abrir cada original.

## Autoría y contenido

La ficha atribuye a Felipe Flores el desarrollo del software, la interfaz y la integración del visor. Se diferencia expresamente esa autoría de la correspondiente a las geometrías y texturas de los modelos anatómicos. Las fuentes revisadas no permiten verificar autores y licencias individuales de todos los modelos; no se declaran procedencias ni licencias en la ficha.

El enfoque de educación superior y colaboración interdisciplinaria procede del objetivo aportado por Felipe para esta incorporación. Se presenta como aplicación educativa, sin atribuir colaboraciones institucionales concretas ni efectos pedagógicos medidos.

## Generación y mantenimiento

Se reutilizan las tarjetas, los estilos, el carrusel, la galería y la estructura de ficha existentes. No se modifican `css/portfolio.css`, `js/portfolio.js` ni el hero 3D. El generador admite ahora `applicationUrl` y `applicationLabel` para la llamada principal de una aplicación funcional, y `credits` para delimitar autoría y recursos. Los proyectos que no usan estos campos mantienen sus acciones anteriores.

`npm run build` regenera portada, catálogo, menús, ficha y sitemap. `npm test` valida recursos, metadatos y rutas. Las pruebas específicas del visor están en `tests/odontologia.spec.js`; el orden editorial se comprueba en `tests/project-order.spec.js`.

## Verificación de la incorporación

- `npm run build`: correcto; 13 fichas, 21 HTML validados y 20 rutas de sitemap.
- `npm test`: correcto; recursos, metadatos, enlaces internos, accesibilidad estructural y sintaxis JavaScript.
- Regresión final: `hero.spec.js`, `odontologia.spec.js`, `project-order.spec.js`, `project-layout.spec.js` y `seo-pages.spec.js` en las cuatro configuraciones del repositorio.
- Chrome en escritorio, tablet y Android: 61 pruebas superadas y 8 omitidas por condiciones de dispositivo.
- WebKit con perfil iPhone: 20 pruebas superadas y 3 omitidas por condiciones de dispositivo/capacidad. WebKit se descargó desde la distribución oficial de Playwright en una carpeta de trabajo externa al repositorio para completar esa ejecución.
- Total: 81 pruebas superadas y 11 omitidas; ningún fallo pendiente en el conjunto final. Se usan perfiles de navegador, no dispositivos físicos.
- Comprobación visual adicional en navegador a 320, 390, 820 y 1440 px, sin desbordamiento horizontal.
- La llamada «Explorar visor 3D» se abrió y confirmó contra la aplicación publicada; se visualizaron modelos reales durante la captura.
- Los datos de los 12 proyectos anteriores coinciden exactamente con los de HEAD. Sus fichas generadas solo añaden la entrada del menú común.
- Sin cambios en estilos, JavaScript de interacción, hero 3D, dependencias ni aplicación independiente.
