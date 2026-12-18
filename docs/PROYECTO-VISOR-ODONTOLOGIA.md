# Visor anatómico 3D para Odontología: presentación en el portafolio

Fecha de revisión: 18 de diciembre de 2026.

## Rutas y alcance

- Ficha: `/proyectos/visor-anatomico-odontologia/`.
- Aplicación: https://felipeflores.tech/odontologia3D/.
- Código: https://github.com/ffelipev2/odontologia3D.

La presentación se mantiene en `data/projects.json` y se genera en portada, catálogo, ficha y proyectos relacionados mediante `scripts/build-site.mjs`. La aplicación se mantiene en su repositorio independiente.

## Catálogo y funciones comprobadas

La aplicación publicada muestra siete modelos: Mandíbula 1, Implante dental en corte, Tercer molar inferior con inclusión horizontal, Molar en corte longitudinal, Cráneo, Humano y Diente. Las dos mandíbulas anteriores permanecen como entradas ocultas en el catálogo del repositorio de la aplicación.

La revisión visual confirmó marcadores turquesa en la mandíbula, el implante, el tercer molar y el molar en corte longitudinal. Se abrió el hotspot «Cuerpo del implante» y se comprobó su ficha explicativa. El control Anotaciones muestra u oculta los puntos. Los marcadores se ocultan cuando la geometría los tapa. El visor permite rotar, desplazar, ampliar y recentrar la cámara, además de recuperar la vista de un modelo durante la sesión.

El README y el catálogo del repositorio documentan Three.js, WebGL, OrbitControls, GLB/glTF con Meshopt, OBJ/MTL y STL. La aplicación publicada tiene hotspots en el molar en corte longitudinal, aunque la versión del catálogo obtenida de GitHub durante la revisión todavía no los incluía.

## Autoría

Felipe confirmó la autoría propia de los nuevos modelos en la solicitud de actualización. La ficha destaca el implante dental en corte, el tercer molar inferior con inclusión horizontal y el molar en corte longitudinal, además del desarrollo del visor y su interfaz. Esta atribución sustituye la descripción anterior que excluía globalmente la autoría de las geometrías y texturas. No se extiende esa atribución a todos los modelos históricos del catálogo.

## Capturas actuales

Las cuatro imágenes se capturaron desde la aplicación publicada con sus modelos renderizados. Se conservan los originales JPEG a 1920 × 861 px y copias WebP a 1600 × 718 px, sin recortar la interfaz:

- `implante-dental-corte`: imagen principal, tarjeta del proyecto y metadatos sociales.
- `implante-hotspot`: ficha «Cuerpo del implante» abierta.
- `tercer-molar-horizontal`: corte lateral con marcadores.
- `molar-corte-longitudinal`: interior del diente con marcadores.

La galería usa estas cuatro capturas. Las capturas anteriores permanecen disponibles como archivos históricos. No se utilizan imágenes generadas ni se modifica la apariencia de los modelos.

## Mantenimiento y validación

Ejecutar `npm run build` después de editar los datos. `npm test` comprueba recursos, metadatos, enlaces internos y sintaxis. `tests/odontologia.spec.js` comprueba la integración en portada y catálogo, la imagen principal, la autoría, los hotspots mencionados en la descripción, los originales, la carga de imágenes y el comportamiento adaptable.
