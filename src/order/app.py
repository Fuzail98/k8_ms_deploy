from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/order", methods=["POST"])
def create_order():
    data = request.json
    return jsonify({"message": "Order created", "order": data})

@app.route("/", methods=["GET"])
def health():
    return "Order service alive"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=4001)
