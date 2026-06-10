from flask import Blueprint, request, jsonify

from services.domain_analyzer import analyze_domain

domain_bp = Blueprint("domain", __name__)


@domain_bp.route("/analyze-domain", methods=["POST"])
def domain_analysis():

    data = request.json

    domain = data.get("domain")

    result = analyze_domain(domain)

    return jsonify(result) 