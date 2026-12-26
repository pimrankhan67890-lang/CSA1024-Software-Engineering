from flask import Flask, redirect, render_template_string, request, url_for
app = Flask(__name__)
items = []
PAGE = """<!doctype html><title>To-do</title><h1>To-do list</h1><form method=post><input name=task required maxlength=120><button>Add</button></form><ul>{% for i,t in enumerate(items) %}<li>{% if t[1] %}<s>{{ t[0] }}</s>{% else %}{{ t[0] }}{% endif %} <form style="display:inline" method=post action="/done/{{ i }}"><button>Complete</button></form></li>{% endfor %}</ul>"""
@app.get("/")
def home(): return render_template_string(PAGE, items=items, enumerate=enumerate)
@app.post("/")
def add():
    value=request.form.get("task", "").strip()
    if value: items.append([value, False])
    return redirect(url_for("home"))
@app.post("/done/<int:index>")
def done(index):
    if 0 <= index < len(items): items[index][1]=True
    return redirect(url_for("home"))
if __name__ == "__main__": app.run(host="0.0.0.0", port=5000)
