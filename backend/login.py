from flask import Blueprint, request, jsonify, current_app

auth_bp = Blueprint("auth_bp", __name__)

@auth_bp.route("/register", methods=["POST"])
def register():
    body = request.get_json()
    email = body.get("email")
    password = body.get("password")
    if not email or not password:
        return jsonify({"error":  "Email and password are required"}), 400

    supabase = current_app.supabase
    try:
        supabase.auth.sign_up({
            "email" : email,
            "password" : password
        })
        return jsonify({"message": "user registered successful"}), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 400

@auth_bp.route("/login", methods=["POST"])
def login():
    body = request.get_json()
    email = body.get("email")
    password = body.get("password")
    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400
    
    supabase = current_app.supabase
    try:
        supabase.auth.sign_in_with_password({
            "email": email,
            "password": password
        })
        return jsonify({"message": "user logged in successfully"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 400



    