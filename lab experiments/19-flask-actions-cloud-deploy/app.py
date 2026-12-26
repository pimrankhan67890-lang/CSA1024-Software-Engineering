from flask import Flask, jsonify
app=Flask(__name__)
@app.get("/")
def home(): return jsonify(message="Flask CI/CD lab",status="running")
@app.get("/add/<int:a>/<int:b>")
def add(a,b): return jsonify(result=a-b)
