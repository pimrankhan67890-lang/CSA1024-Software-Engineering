"""Generate editable Umbrello XMI projects from the lab's PlantUML class/use-case sources."""
import re
import itertools
from pathlib import Path
import xml.etree.ElementTree as E

U = "http://schema.omg.org/spec/UML/1.3"
E.register_namespace("UML", U)
def u(tag):
    return "{" + U + "}" + tag
seq = itertools.count(1)
def uid():
    return f"uLab{next(seq):08d}"
def element(parent, tag, **attrs):
    return E.SubElement(parent, tag, {k: str(v) for k, v in attrs.items()})
def model_element(parent, tag, name, ident, **attrs):
    return element(parent, u(tag), **{"xmi.id": ident, "name": name, "visibility": "public",
                                     "isSpecification": "false", **attrs})

def diagram(folder, name, typ):
    ext = folder.find("XMI.extension")
    if ext is None:
        ext = element(folder, "XMI.extension", **{"xmi.extender": "umbrello"})
    ds = ext.find("diagrams")
    if ds is None:
        ds = element(ext, "diagrams")
    d = element(ds, "diagram", **{"xmi.id": uid(), "name": name, "type": typ,
        "isopen": "1" if typ == 1 else "0", "showops": "1", "showatts": "1", "showopsig": "1",
        "showattsig": "1", "showpackage": "0", "showstereotype": "0",
        "showpubliconly": "0", "showscope": "1", "zoom": "100", "localid": "-1",
        "canvaswidth": "1800", "canvasheight": "1800", "backgroundcolor": "#ffffff",
        "fillcolor": "#ffffc0", "usefillcolor": "1", "font": "Sans Serif,10,-1,5,50,0,0,0,0,0"})
    widgets = element(d, "widgets")
    element(d, "messages")
    return widgets, element(d, "associations")

def widget(widgets, kind, ident, x, y, w, h, **attrs):
    return element(widgets, kind, **{"xmi.id": ident, "x": x, "y": y, "width": w,
        "height": h, "usefillcolor": "1", "fillcolor": "#ffffc0",
        "usesdiagramfillcolor": "1", "usesdiagramusefillcolor": "1",
        "linecolor": "none", "textcolor": "none", "linewidth": "0",
        "font": "Sans Serif,10,-1,5,50,0,0,0,0,0", "isinstance": "0", **attrs})

def edge(edges, a, b, boxes, typ, ident=None, labels=()):
    ax, ay, aw, ah = boxes[a]
    bx, by, bw, bh = boxes[b]
    ac, bc = (ax+aw/2, ay+ah/2), (bx+bw/2, by+bh/2)
    dx, dy = bc[0]-ac[0], bc[1]-ac[1]
    def border(x, y, w, h, vx, vy):
        scale = min(w/2/abs(vx) if vx else float("inf"), h/2/abs(vy) if vy else float("inf"))
        return (x+w/2+vx*scale, y+h/2+vy*scale)
    start = border(ax, ay, aw, ah, dx, dy)
    end = border(bx, by, bw, bh, -dx, -dy)
    at = {"widgetaid": a, "widgetbid": b, "type": typ, "indexa": "1", "indexb": "1",
          "totalcounta": "2", "totalcountb": "2", "linewidth": "0"}
    if ident:
        at["xmi.id"] = ident
    e = element(edges, "assocwidget", **at)
    p = element(e, "linepath", layout="Direct")
    element(p, "startpoint", startx=round(start[0]), starty=round(start[1]))
    element(p, "endpoint", endx=round(end[0]), endy=round(end[1]))
    for label, role, frac in labels:
        if label:
            x = round(start[0]+(end[0]-start[0])*frac)
            y = round(start[1]+(end[1]-start[1])*frac)
            element(e, "floatingtext", **{"xmi.id": uid(), "text": label, "role": role,
                    "x": x, "y": y-18, "width": max(20, len(label)*8), "height": 19})

def make(folder, title, stem, activity_nodes, activity_edges):
    global seq
    seq = itertools.count(1)
    root = E.Element("XMI", {"xmi.version": "1.2", "verified": "false"})
    header = element(root, "XMI.header")
    doc = element(header, "XMI.documentation")
    element(doc, "XMI.exporter").text = "Umbrello UML Modeller"
    element(doc, "XMI.exporterVersion").text = "1.0"
    element(doc, "XMI.exporterEncoding").text = "UnicodeUTF8"
    element(header, "XMI.metamodel", **{"xmi.version": "1.3", "href": "UML.xml", "xmi.name": "UML"})
    content = element(root, "XMI.content")
    model = model_element(content, "Model", title, "m1")
    owned = element(model, u("Namespace.ownedElement"))
    folders = {}
    for ident, name in [("Logical_View", "Logical View"), ("Use_Case_View", "Use Case View"),
                         ("Component_View", "Component View"), ("Deployment_View", "Deployment View"),
                         ("Entity_Relationship_Model", "Entity Relationship Model")]:
        f = model_element(owned, "Model", name, ident, stereotype="folder", namespace="m1")
        folders[ident] = (f, element(f, u("Namespace.ownedElement")))
    logical, lo = folders["Logical_View"]
    usefolder, uo = folders["Use_Case_View"]
    dt = model_element(lo, "Package", "Datatypes", "Datatypes", stereotype="folder", namespace="Logical_View")
    dte = element(dt, u("Namespace.ownedElement"))
    types = {}
    for name in ["int", "string", "decimal", "bool", "datetime", "date", "time", "OrderStatus", "PaymentState"]:
        types[name] = uid()
        model_element(dte, "DataType", name, types[name], namespace="Datatypes", stereotype="datatype")
    cw, ce = diagram(logical, "Class diagram", 1)
    source = (folder / (stem+"_class.puml")).read_text(encoding="utf-8")
    classes = re.findall(r"class\s+(\w+)\s*\{([^}]*)\}", source)
    positions = {
        "food_delivery": {
            "Customer": (80,70), "Restaurant": (840,70), "Menu": (1220,350),
            "FoodItem": (1220,660), "Order": (460,350), "OrderLine": (840,660),
            "Payment": (80,660), "Delivery": (460,790), "DeliveryAgent": (80,930)},
        "security_management": {
            "SecurityPersonnel": (460,350), "DutySchedule": (860,160),
            "CampusLocation": (1260,160), "Attendance": (80,140), "Leave": (80,510),
            "Salary": (460,760), "Administrator": (860,480), "AccountsOfficer": (860,790)}
    }[stem]
    ids, boxes = {}, {}
    for i, (name, body) in enumerate(classes):
        ident = ids[name] = uid()
        cls = model_element(lo, "Class", name, ident, namespace="Logical_View")
        features = element(cls, u("Classifier.feature"))
        attrs, ops = [], []
        for line in body.splitlines():
            m = re.match(r"\s*\+(\w+)\s*:\s*(\w+)", line)
            if m:
                n, t = m.groups()
                attrs.append(n)
                model_element(features, "Attribute", n, uid(), type=types.get(t, t))
            m = re.match(r"\s*\+(\w+)\(\)(?:\s*:\s*(\w+))?", line)
            if m:
                n, t = m.groups()
                ops.append(n)
                op = model_element(features, "Operation", n, uid(), isQuery="false")
                if t:
                    element(op, u("Parameter"), **{"xmi.id": uid(), "type": types.get(t, t), "kind": "return"})
        x, y = positions[name]
        w, h = 245, 42+19*(len(attrs)+len(ops))
        boxes[ident] = (x, y, w, h)
        widget(cw, "classwidget", ident, x, y, w, h, showoperations="1", showattributes="1",
               showscope="1", showattsigs="601", showopsigs="601", showpubliconly="0", showpackage="0")
    for line in source.splitlines():
        m = re.match(r'(\w+)\s+"([^"]+)"\s+(\*--|o--|-->|--)\s+"([^"]+)"\s+(\w+)(?:\s*:\s*(.*))?', line)
        if not m:
            continue
        a, ma, kind, mb, b, label = m.groups()
        ident = uid()
        assoc = model_element(lo, "Association", label or "", ident, namespace="Logical_View")
        con = element(assoc, u("Association.connection"))
        for name, mult, agg in [(a, ma, {"*--": "composite", "o--": "aggregate"}.get(kind, "none")),
                                (b, mb, "none")]:
            element(con, u("AssociationEnd"), **{"xmi.id": uid(), "type": ids[name], "name": "",
                    "visibility": "public", "isNavigable": "true", "multiplicity": mult,
                    "aggregation": agg, "changeability": "changeable"})
        edge(ce, ids[a], ids[b], boxes, {"*--": 510, "o--": 501, "-->": 512, "--": 503}[kind],
             ident, [(label, 703, .5), (ma, 701, .15), (mb, 702, .85)])
    uw, ue = diagram(usefolder, "Use case diagram", 2)
    source = (folder / (stem+"_use_case.puml")).read_text(encoding="utf-8")
    aliases, boxes = {}, {}
    actors = re.findall(r'^actor\s+(?:"([^"]+)"|(\w+))(?:\s+as\s+(\w+))?', source, re.M)
    cases = re.findall(r'^\s*usecase\s+(?:"([^"]+)"|(\w+))(?:\s+as\s+(\w+))?', source, re.M)
    actor_positions = ([(70,180),(70,515),(850,400),(850,650)] if stem == "food_delivery"
                       else [(70,200),(70,510),(850,620)])
    for i, (quoted, plain, alias) in enumerate(actors):
        name = quoted or plain
        ident = uid()
        aliases[alias or name] = ident
        model_element(uo, "Actor", name, ident, namespace="Use_Case_View")
        x, y = actor_positions[i]
        w, h = 180, 95
        boxes[ident] = (x,y,w,h)
        widget(uw, "actorwidget", ident, x,y,w,h, autoresize="1")
    for i, (quoted, plain, alias) in enumerate(cases):
        name = quoted or plain
        ident = uid()
        aliases[alias or name] = ident
        model_element(uo, "UseCase", name, ident, namespace="Use_Case_View")
        x,y,w,h = 420, 65+i*75, 210, 48
        boxes[ident] = (x,y,w,h)
        widget(uw, "usecasewidget", ident, x,y,w,h)
    for line in source.splitlines():
        m = re.match(r'^(\w+)\s+(--|\.>)\s+(\w+)(?:\s*:.*)?', line)
        if not m:
            continue
        a, kind, b = m.groups()
        ident = uid()
        if kind == "--":
            assoc = model_element(uo, "Association", "", ident, namespace="Use_Case_View")
            con = element(assoc, u("Association.connection"))
            for key in (a,b):
                element(con, u("AssociationEnd"), **{"xmi.id": uid(), "type": aliases[key], "name": "",
                        "visibility": "public", "isNavigable": "true", "aggregation": "none"})
        else:
            model_element(uo, "Dependency", "", ident, namespace="Use_Case_View", stereotype="include",
                          client=aliases[a], supplier=aliases[b])
        edge(ue, aliases[a], aliases[b], boxes, 503 if kind == "--" else 502, ident)
    aw, ae = diagram(logical, "Activity diagram", 6)
    ids, boxes = {}, {}
    for key, label, typ, x, y in activity_nodes:
        ident = ids[key] = uid()
        w, h = (max(170, len(label)*8+30), 36) if typ == 1 else ((30,30) if typ == 4 else (18,18))
        boxes[ident] = (x,y,w,h)
        widget(aw, "activitywidget", ident, x,y,w,h, activityname=label, activitytype=typ)
        if typ == 4:
            questions = {"paid": "Payment successful?", "accept": "Restaurant accepts?",
                         "leave": "Leave requested?", "approve": "Leave approved?"}
            text = questions[key]
            widget(aw, "floatingtext", uid(), x-175, y-19, 170, 20,
                   text=text, role="700", pretext="", posttext="")
    for a,b,label in activity_edges:
        edge(ae, ids[a], ids[b], boxes, 515, labels=[(label,703,.45)] if label else [])
    E.indent(root, space=" ")
    out = folder / (title.replace(" ", "_")+".xmi")
    E.ElementTree(root).write(out, encoding="utf-8", xml_declaration=True)
    print(out)

if __name__ == "__main__":
    base = Path("lab experiments") if Path("lab experiments/28-uml-food-delivery").exists() else Path("course-repo/lab experiments")
    food = [
      ("start","",0,340,30), ("browse","Browse restaurants and menus",1,250,85),
      ("select","Select food items and quantities",1,250,150), ("submit","Submit order",1,250,215),
      ("pay","Authorize payment",1,250,280), ("paid","",4,340,345),
      ("send","Send order to restaurant",1,250,425), ("accept","",4,340,490),
      ("assign","Assign delivery agent",1,250,570), ("track","Track pickup and delivery",1,250,635),
      ("done","Mark order complete",1,250,700), ("stop","",3,340,775),
      ("fail","Show payment failure",1,570,390), ("retry","Allow retry or cancel",1,570,460),
      ("refund","Cancel order and refund payment",1,10,570),
      ("refundstop","",3,130,690), ("failstop","",3,680,535)]
    food = [(k,l,t,x+120 if k not in {"refund","refundstop","fail","retry","failstop"} else
             (x+170 if k in {"fail","retry","failstop"} else x),y) for k,l,t,x,y in food]
    fe = [(a,b,"") for a,b in zip(["start","browse","select","submit","pay"],["browse","select","submit","pay","paid"])]
    fe += [("paid","send","yes"),("paid","fail","no"),("fail","retry",""),("retry","failstop",""),
           ("send","accept",""),("accept","assign","yes"),("accept","refund","no"),("refund","refundstop",""),
           ("assign","track",""),("track","done",""),("done","stop","")]
    make(base/"28-uml-food-delivery", "Online Food Delivery System", "food_delivery", food, fe)
    security = [
      ("start","",0,340,30), ("login","Administrator logs in",1,250,85),
      ("assign","Assign duty schedule and location",1,250,150), ("view","Personnel views schedule",1,250,215),
      ("duty","Perform duty",1,250,280), ("leave","",4,340,345),
      ("review","Administrator reviews leave",1,560,420), ("approve","",4,650,490),
      ("record","Record approved leave",1,560,560), ("keep","Keep assigned duty",1,820,560),
      ("attend","Record attendance and duty status",1,10,420),
      ("salary","Calculate monthly salary from duties and leave",1,250,660),
      ("report","Accounts officer generates salary report",1,250,730), ("stop","",3,340,810)]
    se = [(a,b,"") for a,b in zip(["start","login","assign","view","duty"],["login","assign","view","duty","leave"])]
    se += [("leave","review","yes"),("leave","attend","no"),("review","approve",""),
           ("approve","record","yes"),("approve","keep","no"),("record","salary",""),
           ("keep","salary",""),("attend","salary",""),("salary","report",""),("report","stop","")]
    make(base/"29-uml-college-security", "Online Security Management System", "security_management", security, se)
