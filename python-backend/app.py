from flask import Flask, request, jsonify
from privacy_nlp import analyze_policy

app = Flask(__name__)

@app.route('/analyze', methods=['POST'])
def analyze():
    text = request.json['text']
    result = analyze_policy(text)
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)