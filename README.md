# Proyecto final: evaluar un modelo de pronóstico con datos abiertos

Producto transmedia para Comunicación en Ciencia de Datos. El mundo que se comunica es **cómo evaluar un modelo de pronóstico con un dataset abierto y cómo saber si sus datos son fiables**. El Mundial 2026 es el caso de estudio. La hoja completa del ejercicio (ficha del mundo, fichas de pieza y mapa) está en [`docs/ficha_transmedia.md`](docs/ficha_transmedia.md).

## Las tres piezas
| Pieza | Audiencia | Aporta | Datos que usa |
|---|---|---|---|
| Web (`index.html`) | Curioso o estudiante de datos | Evaluación completa del modelo: exactitud, calibración y errores | ELO, resultados, valor de plantilla (`data/datos.js`) |
| Reel (`reel.html`) | Aficionado en redes | Gancho: predecir contando el pasado | Minuto de cada gol (`data/reel_datos.js`) |
| Pódcast | Usuario de datos | Qué mide realmente una columna | Tarjetas y árbitros (pendiente) |

Regla del proyecto: si dos piezas dicen lo mismo, una sobra. Cada pieza usa variables distintas del dataset.

## Estructura
```
index.html          Web interactiva (centro del proyecto)
reel.html           Reel animado (9:16, 25 s)
css/  js/           Estilos y código de la web y del reel
data/               datos.js · reel_datos.js  (generados por el script)
scripts/            config.py · preparar_datos.py
docs/               ficha_transmedia.md
requirements.txt    pandas, numpy
```

## Regenerar los datos
1. Descarga el dataset (ver Fuente) y descomprímelo junto a esta carpeta, o indica la carpeta `data/csv` del dataset con la variable `DATASET_CSV`.
2. `pip install -r requirements.txt`
3. `python scripts/preparar_datos.py`

Los parámetros (rutas, nombres en español, tramos de probabilidad y de minutos) están en `scripts/config.py`.

## Publicar con GitHub Pages
**Settings → Pages**, rama `main`, carpeta `/ (root)`. La web queda en `https://diegoglez122.github.io/Proyecto-Final-de-CCD/` y el reel en `.../reel.html`.

## Fuente de los datos
Datos: FIFA World Cup 2026 Dataset, de mominullptr (licencia CC0): https://github.com/mominullptr/FIFA-World-Cup-2026-Dataset
Modelo de pronóstico: sistema de puntuación ELO, creado por Arpad Elo; aquí se aplica con las puntuaciones que trae el dataset.

## Notas y limitaciones
- El dataset es de un solo autor. La final, las semifinales y el total de partidos se contrastaron con fuentes externas; el resto de partidos no se verificó uno a uno.
- Los valores de plantilla son parcialmente estimados (solo las estrellas tienen valor de Transfermarkt), por eso la web usa el ELO como medida principal.
- Los ELO son valores redondeados de una sola fecha y no incluyen la ventaja de ser anfitrión.
- El porcentaje del ELO cuenta el empate como medio triunfo, no como probabilidad de ganar.
- El minuto 90 del dataset incluye los goles del tiempo añadido.

#Para entra al podcast solo toca este enlace:
https://youtu.be/b1v6wZhSeGc?si=hW11GCDnsVXQK0hk

## Autoría
Autor: diegoglez122 · Asignatura: Comunicación en Ciencia de Datos
