def clamp(value, minimum=0, maximum=100):

    return max(
        minimum,
        min(value, maximum)
    )


def calculate_trust_score(data):

    score = 100.0

    # Identity
    if not data.get(
        "identity_verified",
        True
    ):
        score -= 30

    # Device
    if not data.get(
        "device_trusted",
        True
    ):
        score -= 25

    # Location/context
    if data.get(
        "unknown_location",
        False
    ):
        score -= 10

    # Failed authentication
    failed_logins = data.get(
        "failed_logins",
        0
    )

    if failed_logins >= 3:
        score -= 10

    if failed_logins >= 10:
        score -= 15

    # AI threat score
    threat_score = data.get(
        "threat_score",
        0
    )

    score -= threat_score * 0.35

    # Suspicious behavior
    if data.get(
        "suspicious_behavior",
        False
    ):
        score -= 15

    return round(
        clamp(score),
        2
    )


def get_access_decision(trust_score):

    if trust_score >= 80:

        return {
            "decision": "ALLOW",
            "reason": "High trust"
        }

    if trust_score >= 50:

        return {
            "decision": "MONITOR",
            "reason":
                "Medium trust - continuous monitoring required"
        }

    return {
        "decision": "DENY",
        "reason":
            "Low trust - Zero-Trust policy denied access"
    }


def evaluate_trust(data):

    score = calculate_trust_score(
        data
    )

    decision = get_access_decision(
        score
    )

    return {
        "trust_score": score,
        **decision
    }