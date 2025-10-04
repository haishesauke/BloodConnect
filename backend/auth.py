from functools import wraps
from flask import request, jsonify, current_app

def get_token_from_request():
    auth = request.headers.get("Authorization", "")
    if auth and auth.lower().startswith("bearer "):
        return auth.split(" ", 1)[1].strip()
    
    for cookie_name in ("sb-access-token", "access_token", "supabase-access-token"):
        token = request.cookies.get(cookie_name)
        if token:
            return token
    token = request.args.get("access_token")
    if token:
        return token
    return None

def require_auth(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        token = get_token_from_request()
        if not token:
            return jsonify({"error": "missing token"}), 401

        supabase = current_app.supabase
        try:
            user_response = supabase.auth.get_user(token)
        except Exception as e:
            return jsonify({"error": "invalid token", "detail": str(e)}), 401

        # user_response shape can be client-version-dependent; try to pull the user dict robustly
        user = None
        if isinstance(user_response, dict):
            user = user_response.get("data", {}).get("user")
        else:
            # attempt attribute access: response.data.user
            data = getattr(user_response, "data", None)
            if isinstance(data, dict):
                user = data.get("user")
            else:
                user = getattr(user_response, "user", None)

        if not user:
            return jsonify({"error": "token valid but user not found"}), 401

        # attach user to g for downstream access
        g.supabase_user = user
        return fn(*args, **kwargs)
    return wrapper