import json,sys,urllib.parse,subprocess,time
sys.path.insert(0,'.')
KEY="api2demo"
def record(eid):
    url="https://api.europeana.eu/record/v2%s.json?wskey=%s"%(eid,KEY)
    for i in range(4):
        r=subprocess.run(["curl","-sS","--max-time","60",url],capture_output=True,text=True)
        try:
            d=json.loads(r.stdout)
            if d.get("success"): return d.get("object")
        except Exception: pass
        time.sleep(2+2*i)
    return None
def brief(o):
    if not o: return None
    pcho=o["proxies"][0]
    agg=o["aggregations"][0]
    def g(k):
        v=pcho.get(k) or {}
        if isinstance(v,dict):
            for kk in ("es","ca","def","en"):
                if kk in v: return v[kk][0] if isinstance(v[kk],list) else v[kk]
            if v: 
                k0=list(v)[0]; return v[k0][0] if isinstance(v[k0],list) else v[k0]
        return ""
    return {
     "title":g("dcTitle"),"desc":g("dcDescription")[:400],"creator":g("dcCreator"),
     "date":g("dcDate") or g("dctermsCreated") or g("dctermsIssued"),
     "subject":g("dcSubject"),"spatial":g("dctermsSpatial") or g("dcCoverage"),
     "rights_stmt":agg.get("edmRights",{}).get("def",[""])[0] if isinstance(agg.get("edmRights"),dict) else "",
     "dcRights":g("dcRights"),
     "isShownAt":agg.get("edmIsShownAt",""),"isShownBy":agg.get("edmIsShownBy",""),
     "provider":(agg.get("edmDataProvider",{}).get("def",[""])[0] if isinstance(agg.get("edmDataProvider"),dict) else ""),
    }
