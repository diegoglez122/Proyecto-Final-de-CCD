# Un hallazgo, un mundo transmedia: hoja del equipo

**Asignatura:** Comunicación en Ciencia de Datos

## Ficha del mundo
- **Mundo (una frase):** cómo evaluar un modelo de pronóstico con un dataset abierto y cómo saber si sus datos son fiables. El Mundial 2026 es el caso de estudio.
- **Dato canónico:** en 104 partidos del Mundial 2026, el favorito según su puntuación ELO ganó 70, empató 24 y perdió 10.
- **Fuente:** FIFA World Cup 2026 Dataset, de mominullptr (CC0), https://github.com/mominullptr/FIFA-World-Cup-2026-Dataset. Cálculo propio. La final, las semifinales y el total de partidos se contrastaron con fuentes externas.
- **Tres audiencias:**
  1. Aficionado en redes, sin base de datos.
  2. Curioso o estudiante de datos que quiere ver el análisis.
  3. Persona que usa datos y no siempre comprueba qué mide cada columna.
- **Una pregunta que el dato no responde:** ¿por qué falla el pronóstico en un partido concreto? El dato dice cuántas veces y cuánto, no por qué (lesiones, táctica, azar).

## Fichas de pieza
**Pieza 1: reel (Instagram o TikTok, 25 s)**
- **Audiencia:** aficionado en redes.
- **Qué aporta que las otras no:** el gancho y la idea de predecir contando el pasado (del minuto de cada gol a una probabilidad).
- **Acción:** entrar a la web (enlace en el perfil) y seguir.
- **Fuente:** FIFA World Cup 2026 Dataset (mominullptr); modelo ELO, de Arpad Elo.

**Pieza 2: web interactiva (centro del proyecto)**
- **Audiencia:** curioso o estudiante de datos.
- **Qué aporta que las otras no:** la evaluación completa del modelo (exactitud, calibración, errores) y lo interactivo (pronosticador y comparador).
- **Acción:** explorar el modelo y probar el pronosticador.
- **Fuente:** FIFA World Cup 2026 Dataset; cálculo propio; contraste externo de la final, las semifinales y el total de partidos.

**Pieza 3: pódcast (5 min)**
- **Audiencia:** persona que usa datos sin comprobarlos.
- **Qué aporta que las otras no:** un criterio para leer un dato: qué mide una columna (historial frente a torneo) y cómo comprobarlo.
- **Acción:** entrar a la web y seguir.
- **Fuente:** FIFA World Cup 2026 Dataset y su documentación; cálculo propio de tarjetas por partido.

## Mapa del mundo
```
Aficionado en redes ──▶  REEL  ───────────┐
                                           ▼
Curioso de datos ──────▶ WEB  (centro: el modelo) ◀── enlaces del reel y del pódcast
                                           ▲
Usuario de datos ──────▶ PÓDCAST ─────────┘
```
Entrada por audiencia: reel, web y pódcast. Las tres piezas llevan a la web.

## Qué pieza sobra o falta
- **Sobra:** ninguna. Cada pieza usa datos y mensajes distintos.
- **Falta:** una pieza para quien no usa redes ni escucha pódcast (por ejemplo, un cartel o una infografía).

## Controles
- [x] Cada pieza se entiende sola.
- [x] Ninguna pieza repite a otra (cada una usa variables distintas del dataset).
- [x] La fuente aparece en las tres piezas, dicha en voz en el reel y el pódcast, y escrita en la web.
