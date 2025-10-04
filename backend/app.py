import os
from functools import wraps
from flask import Flask, request, jsonify, g
from flask_cors import CORS
from dotenv import load_dotenv
from supabase import create_client, Client
from login import auth_bp
from auth import require_auth

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise RuntimeError("SUPABASE_URL and SUPABASE_KEY must be set")

def create_app():
    app = Flask(__name__)
    CORS(app, resources={r"/*": {"origins": "*"}})
    try:
        app.supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
    except Exception as e:
        raise RuntimeError(f"Failed to connect to Supabase: {e}")


    app.register_blueprint(auth_bp, url_prefix = "/auth")

    @app.route("/protected")
    @require_auth
    def protected():
        user = g.supabase_user  # set by require_auth
        return jsonify({
            "msg": "access granted",
            "user": {
                "id": user.get("id"),
                "email": user.get("email"),
                "aud": user.get("aud"),
                "role": user.get("role"),
            }
        })

    @app.route("/health")
    def health():
        return jsonify({"status": "ok"})

    return app

if __name__ == "__main__":
    create_app().run(debug=True)
