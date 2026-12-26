from flask import Flask, jsonify
import os
import mysql.connector

app = Flask(__name__)

def connection():
    return mysql.connector.connect(
        host=os.environ.get("DB_HOST", "mysql-service"),
        user=os.environ.get("DB_USER", "root"),
        password=os.environ["DB_PASSWORD"],
        database=os.environ.get("DB_NAME", "college"),
    )

@app.get("/api/students")
def students():
    db = connection()
    try:
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT id, name, dept FROM students ORDER BY id")
        return jsonify(cursor.fetchall())
    finally:
        db.close()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
