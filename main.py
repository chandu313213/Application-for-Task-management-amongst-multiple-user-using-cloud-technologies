from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from google.cloud import firestore
import os

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

db = firestore.Client()

@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static_file(path):
    return send_from_directory('.', path)

if __name__ == '__main__':
    app.run(debug=True)
