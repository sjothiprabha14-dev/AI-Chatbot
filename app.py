from flask import Flask, request, jsonify, render_template, session
from chatbot import chat
import os

app = Flask(__name__)
app.secret_key = os.urandom(24)

@app.route("/")
def home():
    session["history"] = []
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat_endpoint():
    data = request.get_json()
    user_message = data.get("message", "").strip()

    if not user_message:
        return jsonify({"error": "Empty message"}), 400

    history = session.get("history", [])
    bot_reply = chat(user_message, history)
    session["history"] = history

    return jsonify({"response": bot_reply})

@app.route("/reset", methods=["POST"])
def reset():
    session["history"] = []
    return jsonify({"status": "cleared"})

if __name__ == "__main__":
    app.run(debug=True)