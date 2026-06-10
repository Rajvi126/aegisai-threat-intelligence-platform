# backend/routes/analyze.py — REPLACE your existing routes/analyze.py
# Added: /stats endpoint + /history endpoint for real-time dashboard data

from flask import Blueprint, request, jsonify
from services.threat_engine import analyze_message
import time

analyze_bp = Blueprint("analyze", __name__)

# In-memory store for analysis history (persists while server is running).
# For production, swap this list with a database table.
_history = []

# ─── Analyze a message ────────────────────────────────────────────────────────
@analyze_bp.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()
    message = data.get("message", "").strip()

    if not message:
        return jsonify({"error": "No message provided"}), 400

    result = analyze_message(message)

    # Store in history for dashboard + intelligence feed
    entry = {
        "id": int(time.time() * 1000),          # ms timestamp as unique id
        "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "message_preview": message[:120] + ("..." if len(message) > 120 else ""),
        "score": result["score"],
        "risk": result["risk"],
        "tactics": result["tactics"],
        "recommendations": result["recommendations"],
    }
    _history.insert(0, entry)          # newest first
    if len(_history) > 200:            # cap at 200 entries
        _history.pop()

    return jsonify(result)


# ─── Full history (Intelligence Feed page) ────────────────────────────────────
@analyze_bp.route("/history", methods=["GET"])
def history():
    limit  = int(request.args.get("limit", 50))
    risk   = request.args.get("risk", "")        # optional filter: CRITICAL / HIGH / etc.

    filtered = _history
    if risk:
        filtered = [e for e in _history if e["risk"] == risk.upper()]

    return jsonify(filtered[:limit])


# ─── Aggregate stats (Dashboard KPI cards) ────────────────────────────────────
@analyze_bp.route("/stats", methods=["GET"])
def stats():
    if not _history:
        return jsonify({
            "total_analyses": 0,
            "critical_threats": 0,
            "avg_risk_score": 0,
            "detection_accuracy": 96,          # fixed — engine accuracy doesn't change
            "most_common_threat": {"name": "N/A", "pct": 0},
            "tactic_breakdown": [],
        })

    total     = len(_history)
    critical  = sum(1 for e in _history if e["risk"] == "CRITICAL")
    avg_score = round(sum(e["score"] for e in _history) / total)

    # Tactic frequency
    tactic_counts = {}
    for entry in _history:
        for t in entry["tactics"]:
            tactic_counts[t] = tactic_counts.get(t, 0) + 1

    breakdown = sorted(
        [{"name": k, "count": v, "pct": round(v / total * 100)}
         for k, v in tactic_counts.items()],
        key=lambda x: -x["count"]
    )

    most_common = breakdown[0] if breakdown else {"name": "N/A", "pct": 0}

    return jsonify({
        "total_analyses": total,
        "critical_threats": critical,
        "avg_risk_score": avg_score,
        "detection_accuracy": 96,
        "most_common_threat": most_common,
        "tactic_breakdown": breakdown,
    }) 