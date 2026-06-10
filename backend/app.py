# backend/app.py — REPLACE your existing app.py

from flask import Flask, jsonify
from flask_cors import CORS
from routes.analyze import analyze_bp
from routes.domain import domain_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(domain_bp)
app.register_blueprint(analyze_bp)

@app.route("/")
def home():
    return {"message": "AegisAI Backend Running"}

if __name__ == "__main__":
    app.run(debug=True) 