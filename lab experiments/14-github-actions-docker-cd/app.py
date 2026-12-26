from flask import Flask, jsonify
app = Flask(__name__)
@app.get("/")
def home(): return jsonify(message="CSA10 Actions demo", status="running")
@app.get("/add/<int:a>/<int:b>")
def add(a,b): return jsonify(result=a+b)
