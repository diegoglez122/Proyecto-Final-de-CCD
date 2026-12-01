"""Configuración del proyecto: rutas, nombres en español y parámetros del análisis."""
import os
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
# Carpeta con los CSV del dataset (se puede cambiar con la variable de entorno DATASET_CSV)
RUTA_CSV = Path(os.environ.get("DATASET_CSV", RAIZ.parent / "FIFA-World-Cup-2026-Dataset-main" / "data" / "csv"))
SALIDA = RAIZ / "data"

# Calibración: tramos de probabilidad (%) del favorito según ELO
LIMITES_PROB = [50, 60, 70, 80, 101]
# Reel: tramos de minutos para contar goles
LIMITES_MINUTO = [0, 15, 30, 45, 60, 75, 90, 200]
ETIQUETAS_TRAMOS = ["1–15", "16–30", "31–45", "46–60", "61–75", "76–90", "Prórroga"]

NOMBRES_ES = {"Spain": "España", "England": "Inglaterra", "France": "Francia", "Switzerland": "Suiza", "Morocco": "Marruecos", "Belgium": "Bélgica", "Norway": "Noruega", "Egypt": "Egipto", "Canada": "Canadá", "Mexico": "México", "USA": "Estados Unidos", "Brazil": "Brasil", "Croatia": "Croacia", "Algeria": "Argelia", "Congo DR": "RD Congo", "South Africa": "Sudáfrica", "South Korea": "Corea del Sur", "Czechia": "Chequia", "Bosnia and Herzegovina": "Bosnia y Herz.", "Germany": "Alemania", "Netherlands": "Países Bajos", "Japan": "Japón", "Scotland": "Escocia", "Sweden": "Suecia", "Tunisia": "Túnez", "Haiti": "Haití", "Saudi Arabia": "Arabia Saudita", "IR Iran": "Irán", "Qatar": "Catar", "Panama": "Panamá", "New Zealand": "Nueva Zelanda", "Uzbekistan": "Uzbekistán", "Jordan": "Jordania", "Iraq": "Irak", "Curaçao": "Curazao", "Ivory Coast": "Costa de Marfil", "Côte d'Ivoire": "Costa de Marfil", "Türkiye": "Turquía"}

ISO2 = {"Algeria": "DZ", "Argentina": "AR", "Australia": "AU", "Austria": "AT", "Belgium": "BE", "Brazil": "BR", "Canada": "CA", "Colombia": "CO", "Croatia": "HR", "Czechia": "CZ", "Ecuador": "EC", "Egypt": "EG", "France": "FR", "Germany": "DE", "Ghana": "GH", "Haiti": "HT", "Iraq": "IQ", "Japan": "JP", "Jordan": "JO", "Mexico": "MX", "Morocco": "MA", "Netherlands": "NL", "Norway": "NO", "Panama": "PA", "Paraguay": "PY", "Portugal": "PT", "Qatar": "QA", "Senegal": "SN", "Spain": "ES", "Sweden": "SE", "Switzerland": "CH", "Tunisia": "TN", "USA": "US", "Uruguay": "UY", "Uzbekistan": "UZ", "Bosnia and Herzegovina": "BA", "Cabo Verde": "CV", "Congo DR": "CD", "Curaçao": "CW", "Côte d'Ivoire": "CI", "IR Iran": "IR", "New Zealand": "NZ", "Saudi Arabia": "SA", "South Africa": "ZA", "South Korea": "KR", "Türkiye": "TR"}
