#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
09_cruce.py - Cruce geografico de apellidos (INE) para la familia Arus Gomez.

QUE HACE
--------
1. Descarga del INE ("Apellidos y nombres mas frecuentes", padron 1-ene-2024)
   el reparto POR PROVINCIA de cada apellido, como 1er apellido y como 2o,
   tanto por PROVINCIA DE NACIMIENTO como por PROVINCIA DE RESIDENCIA.
2. Para cada pareja (apellido del padre + apellido de la madre) calcula en que
   provincias es mas probable que se formara esa pareja, con un metodo explicito.
3. Guarda todo en research/09_cruce_geografico.json

ENDPOINT DEL INE (documentado aqui porque no esta publicado en ningun sitio)
---------------------------------------------------------------------------
  * El widget https://www.ine.es/apellidos/widget?apellido=ARUS SOLO da el
    total nacional (JSON): Total1 = personas con ese 1er apellido,
    Total2 = con ese 2o apellido, Total3 = con los dos.
  * El desglose provincial NO esta en el widget. Esta detras de un formulario
    POST clasico (Struts):
        POST https://www.ine.es/apellidos/formGeneralresult.do?vista=3
        cuerpo: cmb3=<cod_prov>&cmb3=<cod_prov>&...&cmb6=<APELLIDO>&btnBuscar=Consultar
    vista=1 -> provincia de RESIDENCIA, vista=3 -> de NACIMIENTO
    (en las dos el combo de provincias se llama cmb3)
    (vista=4 nacionalidad, vista=5/6 municipio de residencia/nacimiento)
    Los codigos de provincia son los del INE ('08' Barcelona, '50' Zaragoza...),
    '00' = Total nacional, '66' = nacido en el extranjero.
    Devuelve HTML con una tabla: Apellido 1o / Apellido 2o / Ambos apellidos,
    cada uno con Total y "Por mil".
  * Un '.' en la tabla = dato NO publicado: el INE suprime cualquier recuento
    menor de 20 personas para no identificar a nadie. No es un cero.

LIMITES (leer antes de usar esto para nada)
-------------------------------------------
Esto es padron de 2024, no de 1900. Entre medias hay el exodo rural de
1950-1975, que movio millones de personas del campo a Barcelona, Madrid y
Bilbao. Por eso:
  - "Provincia de nacimiento" de los vivos hoy ya incluye a los hijos nacidos
    en la ciudad de destino. Es mejor que residencia, pero no es origen.
  - Un apellido muy raro (ARUS, CANGAS) senala bien; uno de los 20 mas
    frecuentes de Espana (GOMEZ, MARTINEZ, RODRIGUEZ, NAVARRO, CASTILLO) no
    senala casi nada: esta en todas partes.
  - La supresion de recuentos <20 borra justamente las provincias pequenas,
    que es donde mas informacion habria.
ESTO ES UNA PISTA PARA DECIDIR DONDE BUSCAR. NO ES PRUEBA DE ORIGEN DE NADIE.
"""

import json, os, re, sys, time, unicodedata, urllib.parse, urllib.request


def _nfd(x):
    """Quita acentos para comparar nombres de provincia ('Almeria' == 'Almería')."""
    return "".join(c for c in unicodedata.normalize("NFD", x)
                   if unicodedata.category(c) != "Mn")

BASE = "https://www.ine.es/apellidos/formGeneralresult.do"
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(os.path.dirname(HERE), "work09")
OUT = os.path.join(HERE, "09_cruce_geografico.json")

PROVS = {
    "00": "Total", "02": "Albacete", "03": "Alicante/Alacant", "04": "Almeria",
    "01": "Araba/Alava", "33": "Asturias", "05": "Avila", "06": "Badajoz",
    "07": "Balears, Illes", "08": "Barcelona", "48": "Bizkaia", "09": "Burgos",
    "10": "Caceres", "11": "Cadiz", "39": "Cantabria", "12": "Castellon/Castello",
    "13": "Ciudad Real", "14": "Cordoba", "15": "Coruna, A", "16": "Cuenca",
    "20": "Gipuzkoa", "17": "Girona", "18": "Granada", "19": "Guadalajara",
    "21": "Huelva", "22": "Huesca", "23": "Jaen", "24": "Leon", "25": "Lleida",
    "27": "Lugo", "28": "Madrid", "29": "Malaga", "30": "Murcia", "31": "Navarra",
    "32": "Ourense", "34": "Palencia", "35": "Palmas, Las", "36": "Pontevedra",
    "26": "Rioja, La", "37": "Salamanca", "38": "Santa Cruz de Tenerife",
    "40": "Segovia", "41": "Sevilla", "42": "Soria", "43": "Tarragona",
    "44": "Teruel", "45": "Toledo", "46": "Valencia/Valencia", "47": "Valladolid",
    "49": "Zamora", "50": "Zaragoza", "51": "Ceuta", "52": "Melilla",
    "66": "Nacido en el extranjero",
}

SURNAMES = ["ARUS", "RODRIGUEZ", "CASTILLO", "CERVERA",
            "GOMEZ", "MARTINEZ", "NAVARRO", "CANGAS"]

# pareja = (apellido del padre, apellido de la madre) deducida de los dos
# apellidos de cada abuelo/abuela de Carla
COUPLES = [
    ("ARUS", "RODRIGUEZ", "padres de Francisco ARUS RODRIGUEZ (abuelo paterno)"),
    ("CASTILLO", "CERVERA", "padres de Concepcion CASTILLO CERVERA (abuela paterna)"),
    ("GOMEZ", "MARTINEZ", "padres de Felipe GOMEZ MARTINEZ (abuelo materno)"),
    ("NAVARRO", "CANGAS", "padres de Angeles NAVARRO CANGAS (abuela materna)"),
]

VISTAS = {"nacimiento": ("3", "cmb3"), "residencia": ("1", "cmb3")}
# (ojo: las dos vistas usan el mismo nombre de combo, cmb3; solo cambia "vista=")


# ---------------------------------------------------------------- descarga
def fetch(surname, vista_name, sleep=1.5):
    """Descarga (con cache en disco) la tabla provincial de un apellido."""
    vista, combo = VISTAS[vista_name]
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, "ine_%s_%s.html" % (surname, vista_name))
    if os.path.exists(path) and os.path.getsize(path) > 5000:
        return open(path, encoding="utf-8", errors="replace").read()
    body = "&".join("%s=%s" % (combo, c) for c in PROVS)
    body += "&cmb6=" + urllib.parse.quote(surname) + "&btnBuscar=Consultar"
    req = urllib.request.Request(
        BASE + "?vista=" + vista, data=body.encode("ascii"),
        headers={"User-Agent": "Mozilla/5.0 (genealogy research client)",
                 "Content-Type": "application/x-www-form-urlencoded"})
    html = urllib.request.urlopen(req, timeout=90).read().decode("utf-8", "replace")
    open(path, "w", encoding="utf-8").write(html)
    time.sleep(sleep)          # no machacar al INE
    return html


def parse(html):
    """HTML del INE -> {provincia: {'ap1':n|None,'ap2':n|None,'ambos':n|None}}.
    'ap1'/'ap2'/'ambos' = recuentos; 'pormil*' = tasa por mil habitantes de esa
    provincia (la que publica el propio INE, ya normalizada por poblacion).
    None = el INE no publica el dato (recuento < 20). Nunca lo tratamos como 0."""
    m = re.search(r"<table.*?</table>", html, re.S)
    if not m:
        return {}
    rows = re.findall(r"<tr.*?</tr>", m.group(0), re.S)
    out = {}
    for r in rows:
        cells = [re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", c)).replace("\xa0", " ").strip()
                 for c in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", r, re.S)]
        cells = [c for c in cells if c != ""]
        if len(cells) < 7:
            continue
        name = cells[0]
        if name == "Total" or _nfd(name) in {_nfd(v) for v in PROVS.values()}:
            def num(x):
                x = x.replace(".", "") if re.match(r"^[\d.]+$", x) and "," not in x else x
                if x in ("", ".", "..", "-"):
                    return None
                try:
                    return int(x)
                except ValueError:
                    return None
            def rate(x):
                if x in ("", ".", "..", "-"):
                    return None
                try:
                    return float(x.replace(".", "").replace(",", "."))
                except ValueError:
                    return None
            out[name] = {"ap1": num(cells[1]), "pormil1": rate(cells[2]),
                         "ap2": num(cells[3]), "pormil2": rate(cells[4]),
                         "ambos": num(cells[5]), "pormil_ambos": rate(cells[6])}
    return out


# ---------------------------------------------------------------- metodo
def couple_scores(a, b, tab_a, tab_b, min_floor=10):
    """Probabilidad relativa de que una pareja (hombre apellido a, mujer
    apellido b) se formara en cada provincia.

    MODELO (explicito, y deliberadamente tonto):
      - Suponemos matrimonio dentro de la provincia (endogamia provincial),
        que es lo normal en la Espana rural de antes de 1950.
      - En una provincia p con A_p hombres del apellido a y B_p mujeres del
        apellido b, el numero esperado de parejas a+b es proporcional a
        A_p * B_p  (emparejamiento al azar dentro de la provincia).
      - Usamos como A_p el recuento del apellido como PRIMER apellido
        (lo que hereda el padre) y como B_p el recuento como SEGUNDO apellido
        (lo que hereda la madre de su padre) -> asi aproximamos las dos lineas
        que realmente se cruzan en el nombre del nieto.
      - Normalizamos: score_p = A_p*B_p / sum_q(A_q*B_q)  -> reparto en %.
      - Los datos suprimidos ('.') se sustituyen por min_floor=10 (mitad del
        umbral de 20 del INE) SOLO para no borrar provincias enteras; eso
        inventa un numero, asi que cada celda imputada queda marcada.
    NO corrige migracion, ni tamano de poblacion, ni la epoca. Es un indicador
    de DONDE MIRAR PRIMERO, nada mas.
    """
    rows = []
    for prov in sorted(set(tab_a) | set(tab_b)):
        if prov in ("Total", "Nacido en el extranjero"):
            continue
        A, B = tab_a.get(prov, {}), tab_b.get(prov, {})
        a1, b2 = A.get("ap1"), B.get("ap2")
        imput = []
        if a1 is None:
            a1, _ = min_floor, imput.append(a + " (1er ap.)")
        if b2 is None:
            b2, _ = min_floor, imput.append(b + " (2o ap.)")
        rows.append({"provincia": prov, "n_" + a + "_ap1": a1, "n_" + b + "_ap2": b2,
                     "producto": a1 * b2, "imputado": imput})
    tot = sum(r["producto"] for r in rows) or 1
    for r in rows:
        r["prob_rel_pct"] = round(100.0 * r["producto"] / tot, 2)
    rows.sort(key=lambda r: -r["producto"])
    return rows


def couple_scores_rate(a, b, tab_a, tab_b):
    """SEGUNDO METODO, el que de verdad vale: tasas, no recuentos.

    El metodo del producto de recuentos esta dominado por el tamano de la
    provincia: Madrid y Barcelona ganan siempre porque ahi vive todo el mundo.
    Para preguntar "donde es ESTA combinacion especialmente tipica" hay que
    normalizar por poblacion. El INE ya publica, por provincia, la tasa POR MIL
    habitantes de cada apellido; la usamos tal cual:

        densidad_p = pormil(a como 1er ap.)_p * pormil(b como 2o ap.)_p

    que es proporcional a la probabilidad de que dos personas tomadas al azar
    en esa provincia sean un a- y una b-. Se reparte en % sobre el total.
    Aqui NO imputamos nada: si el INE no publica la tasa, la provincia se
    queda fuera y se anota en 'sin_dato'. Asi no inventamos nada, a cambio de
    perder justo las provincias pequenas.
    """
    rows, sin_dato = [], []
    for prov in sorted(set(tab_a) | set(tab_b)):
        if prov in ("Total", "Nacido en el extranjero"):
            continue
        ra = tab_a.get(prov, {}).get("pormil1")
        rb = tab_b.get(prov, {}).get("pormil2")
        if ra is None or rb is None:
            sin_dato.append(prov)
            continue
        rows.append({"provincia": prov, "pormil_" + a: ra, "pormil_" + b: rb,
                     "densidad": round(ra * rb, 4)})
    tot = sum(r["densidad"] for r in rows) or 1
    for r in rows:
        r["prob_rel_pct"] = round(100.0 * r["densidad"] / tot, 2)
    rows.sort(key=lambda r: -r["densidad"])
    return rows, sorted(sin_dato)


def concentracion(tab, key="ap1"):
    """Cuanto 'senala' un apellido: % que acumula su provincia top y las 3 top."""
    vals = {p: v[key] for p, v in tab.items()
            if p not in ("Total", "Nacido en el extranjero") and v[key]}
    tot = sum(vals.values()) or 1
    top = sorted(vals.items(), key=lambda kv: -kv[1])
    return {"total_publicado": tot,
            "provincias_con_dato": len(vals),
            "top5": [{"provincia": p, "n": n, "pct": round(100.0 * n / tot, 1)}
                     for p, n in top[:5]],
            "pct_top1": round(100.0 * top[0][1] / tot, 1) if top else None,
            "pct_top3": round(100.0 * sum(n for _, n in top[:3]) / tot, 1) if top else None}


def main():
    tablas = {}
    for s in SURNAMES:
        for v in VISTAS:
            try:
                tablas.setdefault(s, {})[v] = parse(fetch(s, v))
                print("ok %-10s %-11s %d provincias" % (s, v, len(tablas[s][v])), file=sys.stderr)
            except Exception as e:
                tablas.setdefault(s, {})[v] = {}
                print("FALLO %s %s: %s" % (s, v, e), file=sys.stderr)
    res = {"surname_tables": tablas,
           "concentracion": {s: {v: concentracion(tablas[s][v]) for v in VISTAS}
                             for s in SURNAMES},
           "couples": {}}
    for a, b, who in COUPLES:
        res["couples"]["%s+%s" % (a, b)] = {
            "quienes": who,
            "por_nacimiento": couple_scores(a, b, tablas[a]["nacimiento"], tablas[b]["nacimiento"]),
            "por_residencia": couple_scores(a, b, tablas[a]["residencia"], tablas[b]["residencia"])}
        for v in VISTAS:
            rows, sin = couple_scores_rate(a, b, tablas[a][v], tablas[b][v])
            res["couples"]["%s+%s" % (a, b)]["tasas_" + v] = rows
            res["couples"]["%s+%s" % (a, b)]["tasas_" + v + "_sin_dato"] = sin
    json.dump(res, open(os.path.join(CACHE, "09_raw.json"), "w", encoding="utf-8"),
              ensure_ascii=False, indent=1)
    print("crudo en", os.path.join(CACHE, "09_raw.json"), file=sys.stderr)
    return res


# ---------------------------------------------------------------- salida
RAREZA = {  # ayuda a leer: cuanta informacion lleva cada apellido
    "ARUS": "rarísimo", "CANGAS": "rarísimo", "CERVERA": "poco frecuente",
    "CASTILLO": "frecuente", "NAVARRO": "frecuente", "GOMEZ": "muy frecuente",
    "MARTINEZ": "muy frecuente", "RODRIGUEZ": "muy frecuente"}

URL_METODO = ("https://www.ine.es/apellidos/formGeneralresult.do?vista=3 "
              "(POST cmb3=<cod.provincia multiple>&cmb6=<APELLIDO>)")


def build_json(res):
    """Monta research/09_cruce_geografico.json con el esquema del BRIEF."""
    tab = res["surname_tables"]
    facts, places, dead_ends, sens = [], [], [], []

    for s in SURNAMES:
        c = res["concentracion"][s]["nacimiento"]
        t = tab[s]["nacimiento"].get("Total", {})
        top = c["top5"][0] if c["top5"] else None
        facts.append({
            "year": 2024,
            "text_es": ("En toda España hay %s personas con %s de primer apellido (%s). "
                        "Por provincia de nacimiento, la primera es %s con %s (%s%% de "
                        "los recuentos publicados); las tres primeras suman el %s%%."
                        % (t.get("ap1"), s, RAREZA[s],
                           top["provincia"] if top else "?", top["n"] if top else "?",
                           top["pct"] if top else "?", c["pct_top3"])),
            "quote": "%s  Total %s  Por mil %s" % (s, t.get("ap1"), t.get("pormil1")),
            "url": URL_METODO, "page": "tabla 'Apellidos por provincia de nacimiento'",
            "confidence": "PROBADO (es el dato del INE; lo que NO esta probado es que "
                          "diga nada del origen de esta familia concreta)"})

    for key, c in res["couples"].items():
        a, b = key.split("+")
        cnt = c["por_nacimiento"][:5]
        rate = c["tasas_nacimiento"][:5]
        facts.append({
            "year": 2024,
            "text_es": ("Pareja %s + %s (%s). Por número de personas, las provincias más "
                        "probables son: %s. Corrigiendo por población (tasas por mil), "
                        "las más probables son: %s."
                        % (a, b, c["quienes"],
                           ", ".join("%s %s%%" % (r["provincia"], r["prob_rel_pct"]) for r in cnt),
                           ", ".join("%s %s%%" % (r["provincia"], r["prob_rel_pct"]) for r in rate))),
            "quote": "cálculo propio sobre los recuentos del INE, no es un dato publicado",
            "url": URL_METODO, "page": "research/09_cruce.py", "confidence": "HIPOTESIS"})
        for r in rate[:3]:
            places.append({
                "place": r["provincia"], "province": r["provincia"], "branch": key,
                "label": "HIPOTESIS",
                "evidence": ("Cruce estadístico de apellidos INE 2024 (provincia de "
                             "nacimiento, tasas por mil): %s%% de la densidad de la "
                             "combinación %s+%s se concentra aquí." % (r["prob_rel_pct"], a, b)),
                "against": ("Ni un solo documento de esta familia apunta a esta provincia. "
                            "El dato es de población viva en 2024, no de 1900. "
                            + ("El apellido %s es %s, así que el reparto por provincia no "
                               "distingue casi nada." % (b, RAREZA[b])
                               if RAREZA[b].startswith(("frec", "muy")) else "")
                            + (" El INE no publica los recuentos menores de 20, así que "
                               "faltan %d provincias en este cálculo."
                               % len(c["tasas_nacimiento_sin_dato"])
                               if c["tasas_nacimiento_sin_dato"] else "")).strip()})

    dead_ends.append({
        "what": "https://www.ine.es/apellidos/widget?apellido=ARUS",
        "why": "El widget solo devuelve el total nacional (Total1/Total2/Total3). "
               "NO tiene desglose provincial. El desglose está en el formulario POST "
               "formGeneralresult.do (ver cabecera de 09_cruce.py)."})
    dead_ends.append({
        "what": "Cruzar DOS apellidos a la vez en el INE",
        "why": "El formulario solo admite un apellido (campo cmb6). La columna 'Ambos "
               "apellidos' es la gente que lleva el MISMO apellido dos veces "
               "(GÓMEZ GÓMEZ), no GÓMEZ MARTÍNEZ. Por eso el cruce hay que estimarlo: "
               "no se puede consultar directamente."})

    out = {
        "question": ("Solo con estadística de apellidos, ¿de qué provincias es más "
                     "probable que venga cada una de las cuatro ramas de Carla "
                     "(Arus+Rodriguez, Castillo+Cervera, Gomez+Martinez, Navarro+Cangas)?"),
        "answer": ANSWER,
        "people": [],
        "places": places,
        "facts": facts,
        "photos": [],
        "sensitive": sens,
        "dead_ends": dead_ends,
        "manual_visits": [
            {"url": "https://www.ine.es/apellidos/formGeneral.do?vista=3",
             "why": "Para rehacer a mano cualquier tabla: elegir 'Apellidos por provincia "
                    "de nacimiento', marcar todas las provincias y escribir el apellido."},
            {"url": "https://www.idescat.cat/cognoms/?q=Arus",
             "why": "Idescat da el reparto de ARUS por comarca catalana, que es mucho mas "
                    "fino que 'Barcelona' a secas. No lo he explotado aquí."}],
        "metodo": {
            "fuente": "INE, 'Apellidos y nombres más frecuentes', padrón a 1-1-2024",
            "endpoint_documentado": URL_METODO,
            "vistas": {"1": "provincia de residencia", "3": "provincia de nacimiento",
                       "4": "nacionalidad", "5": "municipio de residencia",
                       "6": "municipio de nacimiento"},
            "nota_combo": "las vistas 1 y 3 usan el mismo parametro cmb3",
            "umbral_de_supresion": "el INE no publica recuentos menores de 20; en la tabla "
                                   "aparecen como '.'. No son ceros.",
            "metodo_1_recuentos": "score(p) = N(a como 1er ap.)_p * N(b como 2o ap.)_p, "
                                  "normalizado. Supone matrimonio dentro de la provincia y "
                                  "emparejamiento al azar. Los '.' se imputan a 10 (mitad "
                                  "del umbral) y la celda queda marcada como 'imputado'.",
            "metodo_2_tasas": "score(p) = pormil(a)_p * pormil(b)_p, normalizado. Quita el "
                              "sesgo de tamaño de provincia. No imputa nada: las provincias "
                              "sin dato publicado quedan fuera y se listan en 'sin_dato'.",
            "cuanto_pesa_esto": PESO},
        "concentracion_por_apellido": res["concentracion"],
        "parejas": res["couples"],
        "tablas_INE": tab,
    }
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("escrito", OUT, file=sys.stderr)
    return out


PESO = (
 "POCO, y en una sola dirección. Esto sirve para DECIDIR POR DÓNDE EMPEZAR A BUSCAR "
 "en los archivos, y para nada más. No es prueba de que nadie viniera de ningún sitio, "
 "y nunca debe escribirse en la página como si lo fuera. Tres razones concretas: "
 "(1) son los vivos de 2024, y entre los bisabuelos de Carla y hoy está el éxodo rural "
 "de 1950-1975, que llevó a millones de personas a Barcelona, Madrid y Bilbao; por eso "
 "'nacido en Barcelona' en 2024 puede ser el nieto de un emigrante. (2) Cinco de los "
 "ocho apellidos (GÓMEZ, MARTÍNEZ, RODRÍGUEZ, CASTILLO, NAVARRO) están entre los más "
 "frecuentes de España y aparecen en todas las provincias: su reparto no señala nada. "
 "Toda la señal útil la llevan ARÚS, CANGAS y, de lejos, CERVERA. "
 "(3) El INE borra los recuentos menores de 20, que es justo lo que habría en las "
 "provincias pequeñas, que son las más informativas. "
 "La regla práctica: una provincia que salga arriba aquí es un sitio DONDE MIRAR; "
 "solo pasa a ser un dato cuando aparezca un papel con los dos apellidos, el lugar y "
 "la edad coincidiendo.")

ANSWER = (
 "Con estadística pura, y sin un solo documento todavía, las cuatro ramas apuntan así:\n"
 "- ARÚS + RODRÍGUEZ (abuelo paterno Francisco): BARCELONA, y con mucha diferencia. "
 "Es el resultado más sólido de todo el análisis. En toda España solo hay 255 personas "
 "con ARÚS de primer apellido, y 207 de ellas nacieron en la provincia de Barcelona "
 "(el 81%); las únicas otras provincias con dato publicado son Madrid (27) y Valencia "
 "(5), y Girona y Balears aparecen como segundo apellido. Arús es un apellido catalán. "
 "RODRÍGUEZ no aporta nada: está en las 52 provincias.\n"
 "- NAVARRO + CANGAS (abuela materna Ángeles): BADAJOZ primero, y ASTURIAS después. "
 "CANGAS también es rarísimo (430 personas) y tiene dos núcleos claros por provincia "
 "de nacimiento: Badajoz (90) y Asturias (75). Bizkaia, Araba, Madrid y Barcelona son "
 "destinos de emigración, no orígenes: en Badajoz hay más nacidos (90) que residentes "
 "(67), que es la firma de una provincia de la que la gente se fue. Corrigiendo por "
 "población, Badajoz se lleva el 35% de la combinación. Resulta raro, porque Cangas es "
 "un topónimo asturiano y gallego (Cangas de Onís, Cangas del Narcea, Cangas do "
 "Morrazo); lo más razonable es un apellido trasplantado hace siglos a Extremadura.\n"
 "- CASTILLO + CERVERA (abuela paterna Concepción): VALENCIA y CASTELLÓN, o GRANADA. "
 "Aquí el análisis se parte en dos y hay que decirlo: contando personas gana Valencia "
 "(el 37% de los CERVERA nacieron allí), pero corrigiendo por población suben Granada, "
 "Valencia y Castellón casi empatadas. CERVERA es el único que informa; CASTILLO está "
 "en todas partes.\n"
 "- GÓMEZ + MARTÍNEZ (abuelo materno Felipe): NO SE PUEDE DECIR NADA. Son dos de los "
 "diez apellidos más frecuentes de España (496.272 y 832.396 personas). Contando salen "
 "Madrid y Barcelona, que es solo decir que ahí vive mucha gente; corrigiendo por "
 "población salen Albacete, Cuenca y Murcia, y la diferencia entre la primera (10,6%) "
 "y la décima es mínima. Para esta rama la estadística de apellidos es inútil: hay que "
 "empezar por los nombres FELIPE y DIONISIO, que son poco corrientes, no por los "
 "apellidos.\n"
 "Orden de búsqueda que propongo: 1) Barcelona (Arús) — casi seguro. 2) Badajoz y "
 "Asturias (Cangas). 3) Valencia/Castellón y Granada (Cervera). 4) Gómez Martínez, "
 "a la espera de que otra rama dé el pueblo.\n"
 "AVISO: " + PESO)



if __name__ == "__main__":
    build_json(main())
