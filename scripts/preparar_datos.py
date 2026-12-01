"""Genera data/datos.js (web) y data/reel_datos.js (reel) a partir del FIFA World Cup 2026 Dataset.
Uso:  python scripts/preparar_datos.py"""
import json
import numpy as np
import pandas as pd
import config as C

leer = lambda n: pd.read_csv(C.RUTA_CSV / f"{n}.csv")
equipos = leer("teams").set_index("team_id")
partidos = leer("matches")
plantillas = leer("squads_and_players")
eventos = leer("match_events")


def nombre(i):
    n = equipos.team_name[i]
    return C.NOMBRES_ES.get(n, n)


def bandera(n):
    if n in ("England", "Scotland"):
        tag = "gbeng" if n == "England" else "gbsct"
        return "\U0001F3F4" + "".join(chr(0xE0000 + ord(c)) for c in tag) + "\U000E007F"
    return "".join(chr(0x1F1E6 + ord(c) - 65) for c in C.ISO2[n])


def ganador(r):
    """Id del ganador del partido (con penales si hace falta); None si hay empate sin penales."""
    if r.home_score != r.away_score:
        return r.home_team_id if r.home_score > r.away_score else r.away_team_id
    if pd.notna(r.home_penalty_score):
        return r.home_team_id if r.home_penalty_score > r.away_penalty_score else r.away_team_id
    return None


# ---------- 1) Tabla por selección ----------
filas = []
for r in partidos.itertuples():
    for lado, rival in (("home", "away"), ("away", "home")):
        filas.append(dict(equipo=getattr(r, lado + "_team_id"), fase=r.stage_id,
                          gf=getattr(r, lado + "_score"), ga=getattr(r, rival + "_score"),
                          xgf=getattr(r, lado + "_xg"), xga=getattr(r, rival + "_xg")))
L = pd.DataFrame(filas)
final = partidos[partidos.stage_id == partidos.stage_id.max()].iloc[0]
campeon = ganador(final)
grupos = L[L.fase == 1].copy()
grupos["pts"] = np.where(grupos.gf > grupos.ga, 3, np.where(grupos.gf == grupos.ga, 1, 0))
g = L.groupby("equipo").agg(gf=("gf", "sum"), ga=("ga", "sum"), xgf=("xgf", "sum"), xga=("xga", "sum"), fase=("fase", "max"))
g["pts"] = grupos.groupby("equipo").pts.sum()
valor = plantillas.groupby("team_id").market_value_eur.sum()


def nivel(i, fase):
    """1 grupos, 2 dieciseisavos, 3 octavos, 4 cuartos, 5 semifinal, 6 finalista, 7 campeón."""
    if fase == 7:
        return 7 if i == campeon else 6
    return 5 if fase == 6 else fase


D = [[nombre(i), int(equipos.elo_rating[i]), int(equipos.fifa_ranking_pre_tournament[i]), round(valor[i] / 1e6),
      nivel(i, int(r.fase)), int(r.pts), int(r.gf), int(r.ga), round(float(r.xgf), 1), round(float(r.xga), 1), bandera(equipos.team_name[i])]
     for i, r in g.iterrows()]

# ---------- 2) Favorito según ELO: fallos del modelo y calibración ----------
M, K_acum = [], [[] for _ in range(len(C.LIMITES_PROB) - 1)]
for r in partidos.itertuples():
    a, b = r.home_team_id, r.away_team_id
    ea, eb = equipos.elo_rating[a], equipos.elo_rating[b]
    if ea == eb:
        continue
    f, d = (a, b) if ea > eb else (b, a)
    p = 1 / (1 + 10 ** (-abs(ea - eb) / 400))          # porcentaje ELO (empate = medio triunfo)
    fs, ds = (r.home_score, r.away_score) if f == a else (r.away_score, r.home_score)
    puntos = 1.0 if fs > ds else 0.5 if fs == ds else 0.0
    i = min(len(K_acum) - 1, int((p * 100 - C.LIMITES_PROB[0]) // 10))
    K_acum[i].append((p, puntos))
    if fs <= ds:
        pen = ""
        if pd.notna(r.home_penalty_score):
            pf, pc = (r.home_penalty_score, r.away_penalty_score) if f == a else (r.away_penalty_score, r.home_penalty_score)
            pen = f" ({int(pf)}–{int(pc)} pen.)"
        M.append([1 if r.stage_id == 1 else 2, nombre(f), nombre(d), bandera(equipos.team_name[f]), bandera(equipos.team_name[d]),
                  f"{fs}–{ds}" + pen, round(p * 100), "d" if fs == ds else "u"])
M.sort(key=lambda x: -x[6])
K = []
for lote in K_acum:
    n = len(lote); q = float(np.mean([s for _, s in lote]))
    K.append([n, round(q * 100), round(float(np.mean([p for p, _ in lote])) * 100), round(100 * np.sqrt(q * (1 - q) / n))])

# ---------- 3) Reel: goles por tramo de minutos ----------
goles = eventos[eventos.event_type.isin(["Goal", "Own Goal"])].copy()
goles["minuto"] = pd.to_numeric(goles.minute, errors="coerce")
conteo = pd.cut(goles.minuto, C.LIMITES_MINUTO, labels=C.ETIQUETAS_TRAMOS).value_counts().reindex(C.ETIQUETAS_TRAMOS)
TRAMOS = [[e, int(v)] for e, v in conteo.items()]

dump = lambda x: json.dumps(x, ensure_ascii=False, separators=(",", ":"))
C.SALIDA.mkdir(exist_ok=True)
(C.SALIDA / "datos.js").write_text(f"// Generado por scripts/preparar_datos.py\nconst D={dump(D)};\nconst M={dump(M)},K={dump(K)};\n", encoding="utf-8")
(C.SALIDA / "reel_datos.js").write_text(f"// Generado por scripts/preparar_datos.py\nconst TRAMOS={dump(TRAMOS)};\n", encoding="utf-8")
print("selecciones", len(D), "| fallos del favorito", len(M), "| goles", sum(v for _, v in TRAMOS), "| tramos", [v for _, v in TRAMOS])
