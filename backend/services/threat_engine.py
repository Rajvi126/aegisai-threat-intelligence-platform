from utils.codewords import *
from datetime import datetime, timezone

# =========================
# MESSAGE THREAT ANALYSIS
# =========================
def analyze_message(message):
    text = message.lower()
    score = 0
    tactics = []
    checks = [
        (URGENCY_WORDS, 20, "Urgency"),
        (REWARD_WORDS, 20, "Reward Incentive"),
        (FEAR_WORDS, 20, "Fear Tactic"),
        (AUTHORITY_WORDS, 15, "Authority Impersonation"),
        (PASSWORD_WORDS, 25, "Credential Harvesting"),
        (LOGIN_WORDS, 20, "Account Verification"),
        (FINANCIAL_WORDS, 20, "Financial Fraud"),
        (SCARCITY_WORDS, 15, "Scarcity Pressure")
    ]
    for words, points, tactic in checks:
        if any(word in text for word in words):
            score += points
            tactics.append(tactic)
    if score >= 80:
        risk = "CRITICAL"
    elif score >= 50:
        risk = "HIGH"
    elif score >= 25:
        risk = "MEDIUM"
    else:
        risk = "LOW"
    recommendations = generate_recommendations(tactics)
    return {
        "score": min(score, 100),
        "risk": risk,
        "tactics": tactics,
        "recommendations": recommendations
    }


def generate_recommendations(tactics):

    recommendations = []

    if "Credential Harvesting" in tactics:
        recommendations.append(
            "Do not enter passwords, OTPs, or sensitive credentials."
        )

    if "Financial Fraud" in tactics:
        recommendations.append(
            "Verify all financial requests through official channels."
        )

    if "Authority Impersonation" in tactics:
        recommendations.append(
            "Confirm the sender's identity before taking action."
        )

    if "Urgency" in tactics:
        recommendations.append(
            "Do not rush. Take time to verify the request."
        )

    if "Account Verification" in tactics:
        recommendations.append(
            "Access accounts directly through official websites."
        )

    if not recommendations:
        recommendations.append(
            "No immediate threats detected."
        )

    return recommendations


# =========================
# DOMAIN AGE ANALYSIS
# =========================
def calculate_domain_age(creation_date):
    try:
        if isinstance(creation_date, list):
            creation_date = creation_date[0]
        now = datetime.now(timezone.utc)
        age_days = (now - creation_date).days
        if age_days < 30:
            signal = "Very Suspicious"
        elif age_days < 180:
            signal = "Suspicious"
        elif age_days < 365:
            signal = "New"
        else:
            signal = "Established"
        return {
            "age_days": age_days,
            "signal": signal
        }
    except Exception:
        return {
            "age_days": None,
            "signal": "Unknown"
        }

# =========================
# DOMAIN RISK ANALYSIS
# =========================
def calculate_risk(domain_data):
    score = 0
    reasons = []
    domain = domain_data["domain"].lower()
    suspicious_keywords = [
        "login",
        "verify",
        "secure",
        "update",
        "account",
        "bank"
    ]
    brands = [
        "paypal",
        "amazon",
        "google",
        "microsoft",
        "apple",
        "facebook"
    ]
    # Keyword Detection
    for word in suspicious_keywords:
        if word in domain:
            score += 10
            reasons.append(
                f"Contains suspicious keyword '{word}'"
            )
    # Brand Detection
    for brand in brands:
        if brand in domain:
            score += 15
            reasons.append(
                f"Contains brand keyword '{brand}'"
            )
    # Hyphen Detection
    hyphens = domain.count("-")
    if hyphens >= 2:
        score += 10
        reasons.append(
            "Multiple hyphens detected"
        )
    # Domain Age Analysis
    age_info = calculate_domain_age(
        domain_data.get("raw_creation_date")
    )
    if age_info["age_days"] is not None:
        if age_info["age_days"] < 30:
            score += 30
            reasons.append(
                "Domain registered within last 30 days"
            )
        elif age_info["age_days"] < 180:
            score += 15
            reasons.append(
                "Recently registered domain"
            )
    # Risk Level
    if score >= 80:
        risk_level = "CRITICAL"
    elif score >= 60:
        risk_level = "HIGH"
    elif score >= 30:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"
    confidence = min(
        50 + (len(reasons) * 10),
        99
    )
    return {
        "score": min(score, 100),
        "risk_level": risk_level,
        "reasons": reasons,
        "age_info": age_info,
        "confidence": confidence
    } 

# =========================
# AI THREAT SUMMARY GENERATION
# =========================
def generate_domain_summary(result):
    reasons = result.get("reasons", [])
    if not reasons:
        return (
            "No significant threat indicators were detected."
        )
    summary = (
        "This domain shows the following risk indicators: "
        + ", ".join(reasons)
        + ". Further investigation is recommended."
    )
    return summary