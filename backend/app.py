
from flask import Flask, jsonify
from flask_cors import CORS
import requests

from database import create_table, save_quote, get_quote_history

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return jsonify({
        "message": "Quote Generator API is running!"
    })


@app.route("/api/quote", methods=["GET"])
def get_quote():

    try:
        response = requests.get(
            "https://dummyjson.com/quotes/random",
            timeout=10
        )

        response.raise_for_status()
        data = response.json()

        quote = data["quote"]
        author = data["author"]

        save_quote(quote, author)

        return jsonify({
            "success": True,
            "quote": {
                "quote": quote,
                "author": author
            }
        })

    except requests.RequestException:
        return jsonify({
            "success": False,
            "message": "Unable to fetch quote."
        }), 502

    except (KeyError, ValueError):
        return jsonify({
            "success": False,
            "message": "Invalid quote API response."
        }), 502


@app.route("/api/history", methods=["GET"])
def history():

    quotes = get_quote_history()

    return jsonify({
        "success": True,
        "history": quotes
    })


create_table()

if __name__ == "__main__":
    app.run(debug=True, port=5000)
