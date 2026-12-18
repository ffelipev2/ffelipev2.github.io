# Visor anatómico 3D para Odontología: presentación en el portafolio

Fecha de revisión: 18 de diciembre de 2026.

## Rutas y alcance

- Ficha: `/proyectos/visor-anatomico-odontologia/`.
- Aplicación: https://felipeflores.tech/odontologia3D/.
- Código: https://github.com/ffelipev2/odontologia3D.

La presentación se mantiene en `data/projects.json` y se genera en portada, catálogo, ficha y proyectos relacionados mediante `scripts/build-site.mjs`. La aplicación se mantiene en su repositorio independiente.

## Catálogo y funciones comprobadas

El catálogo actualizado contiene seis modelos: Mandíbula y dentición en 3D, Fractura mandibular con osteosíntesis, Implante dental en corte, Tercer molar inferior con inclusión horizontal, Molar en corte longitudinal y Diente. La fractura mandibular con osteosíntesis ocupa la segunda posición y tiene seis hotspots calibrados sobre su superficie: placa, cuatro tornillos y línea de fractura. Se retiraron Cráneo y Humano del catálogo. Las dos mandíbulas anteriores permanecen como entradas ocultas en el catálogo del repositorio de la aplicación.

La revisión visual confirmó marcadores turquesa en la mandíbula, la fractura mandibular con osteosíntesis, el implante, el tercer molar y el molar en corte longitudinal. Se abrió el hotspot «Cuerpo del implante» y se comprobó su ficha explicativa. El control Anotaciones muestra u oculta los puntos. Los marcadores se ocultan cuando la geometría los tapa. El visor permite rotar, desplazar, ampliar y recentrar la cámara, además de recuperar la vista de un modelo durante la sesión.

El README y el catálogo del repositorio documentan Three.js, WebGL, OrbitControls, GLB/glTF con Meshopt, OBJ/MTL y STL. La aplicación publicada tiene hotspots en el molar en corte longitudinal, aunque la versión del catálogo obtenida de GitHub durante la revisión todavía no los incluía.

## Autoría

Felipe confirmó la autoría propia de los nuevos modelos en la solicitud de actualización. La ficha destaca el implante dental en corte, el tercer molar inferior con inclusión horizontal y el molar en corte longitudinal, además del desarrollo del visor y su interfaz. Esta atribución sustituye la descripción anterior que excluía globalmente la autoría de las geometrías y texturas. No se extiende esa atribución a todos los modelos históricos del catálogo.

## Capturas actuales

La galería contiene tres capturas de la aplicación publicada, una por modelo:

- `implante-dental-corte-centrado`: nueva captura del área del modelo, centrada y sin el menú lateral. Original JPEG y WebP de 1120 × 700 px. Se utiliza en la portada, ficha, catálogo y metadatos sociales.
- `tercer-molar-horizontal`: corte lateral con marcadores, con original JPEG de 1920 × 861 px y WebP de 1600 × 718 px.
- `molar-corte-longitudinal`: interior del diente con marcadores, con las mismas dimensiones que el tercer molar.

Se retiró de la galería la imagen `implante-hotspot`, que repetía la vista del implante sin mostrar la ficha abierta anunciada en su descripción. Los archivos anteriores permanecen como históricos. La captura centrada usa una ruta nueva para evitar que la caché mantenga el encuadre anterior.

La ficha establece `showSourceButton: false` para retirar «Ver código fuente» de las acciones de cabecera. Los enlaces de documentación permanecen en los recursos relacionados.

## Mantenimiento y validación

Ejecutar `npm run build` después de editar los datos. `npm test` comprueba recursos, metadatos, enlaces internos y sintaxis. `tests/odontologia.spec.js` comprueba la integración en portada y catálogo, la imagen principal, la autoría, los hotspots mencionados en la descripción, los originales, la carga de imágenes y el comportamiento adaptable.
