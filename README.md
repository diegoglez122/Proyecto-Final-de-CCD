# ¿Ganan los favoritos? Mundial 2026 en datos

Producto transmedia para Comunicación de Ciencia de Datos: una misma historia de datos en tres formatos. Cada formato usa variables distintas del dataset para que no se repitan datos.

| Formato | Pregunta | Datos que usa |
|---|---|---|
| Web (`index.html`) | ¿Ganan los favoritos? | ELO, ranking FIFA, valor de plantilla, marcadores, fases (`data/datos.js`) |
| Reel (`reel.html`) | ¿En qué minuto se marcan más goles? | Minuto de cada gol (`data/reel_datos.js`) |
| Podcast | Cómo se juega: xG, tiros, disciplina y porteros | (pendiente) |

## Estructura
```
index.html          Web interactiva
reel.html           Reel animado (9:16, 28 s)
css/                style.css (web) · reel.css (reel)
js/                 app.js (web) · reel.js (reel)
data/               datos.js · reel_datos.js  (generados por el script)
scripts/            config.py · preparar_datos.py
requirements.txt    pandas, numpy
```

## Regenerar los datos
1. Descarga el dataset (ver Fuente) y descomprímelo junto a esta carpeta, o indica su ruta con la variable `DATASET_CSV` (la carpeta `data/csv` del dataset).
2. `pip install -r requirements.txt`
3. `python scripts/preparar_datos.py`

Los parámetros (rutas, nombres en español, tramos de probabilidad y de minutos) están en `scripts/config.py`.

## Publicar con GitHub Pages
**Settings → Pages**, rama `main`, carpeta `/ (root)`. La web queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/` y el reel en `.../reel.html`. Solo se carga la tipografía Barlow Condensed desde Google Fonts, con tipografías de respaldo.

## Fuente de los datos
FIFA World Cup 2026 Dataset, de mominullptr (licencia CC0): https://github.com/mominullptr/FIFA-World-Cup-2026-Dataset

## Notas y limitaciones
- El dataset es de un solo autor. La final (España 1–0 Argentina en la prórroga), las semifinales y los totales de 104 partidos y 308 goles se contrastaron con fuentes externas; el resto de partidos no se verificó uno a uno.
- Los valores de plantilla son parcialmente estimados (solo las estrellas tienen valor de Transfermarkt), por eso la web usa el ELO como medida principal de favoritismo.
- Los ELO son valores redondeados de una sola fecha y no incluyen la ventaja de ser anfitrión.
- El porcentaje del ELO cuenta el empate como medio triunfo, no como probabilidad de ganar.
- El minuto 90 del dataset incluye los goles del tiempo añadido.
- Las tarjetas (273 frente a 268) y la posesión del dataset son inconsistentes, por lo que no se usan.

## Autoría
Autor: (tu nombre) · Asignatura: Comunicación de Ciencia de Datos
