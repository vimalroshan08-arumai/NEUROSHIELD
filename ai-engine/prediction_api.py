from flask import Flask, request, jsonify
from flask_cors import CORS

from feature_engineering.extract_features import (
    extract_features,
    feature_dict
)

from detection.anomaly_detection import (
    detect_anomaly
)

from detection.threat_classification import (
    classify_threat
)

from trust.trust_score import (
    evaluate_trust
)


app = Flask(__name__)

CORS(app)


@app.get("/")
def home():

    return jsonify({
        "project": "NEUROSHIELD",
        "service": "AI Prediction Engine",
        "status": "running"
    })


@app.get("/health")
def health():

    return jsonify({
        "status": "healthy",
        "anomaly_detection": True,
        "threat_classification": True,
        "trust_engine": True
    })


@app.post("/predict")
def predict():

    try:

        data = request.get_json(
            silent=True
        )

        if not data:

            return jsonify({
                "success": False,
                "message":
                    "JSON request body required"
            }), 400


        # -------------------------
        # FEATURE ENGINEERING
        # -------------------------

        features = extract_features(
            data
        )

        readable_features = feature_dict(
            data
        )


        # -------------------------
        # ANOMALY DETECTION
        # -------------------------

        anomaly = detect_anomaly(
            features
        )


        # -------------------------
        # THREAT CLASSIFICATION
        # -------------------------

        threat = classify_threat(
            features
        )


        # -------------------------
        # RISK SCORE
        # -------------------------

        threat_score = calculate_threat_score(
            anomaly,
            threat
        )


        # -------------------------
        # ZERO TRUST
        # -------------------------

        trust_input = {
            **data,
            "threat_score": threat_score
        }

        trust = evaluate_trust(
            trust_input
        )


        # -------------------------
        # RESPONSE
        # -------------------------

        return jsonify({

            "success": True,

            "features":
                readable_features,

            "anomaly":
                anomaly,

            "threat":
                threat,

            "threat_score":
                threat_score,

            "zero_trust":
                trust
        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "AI prediction failed",

            "error":
                str(error)

        }), 500


def calculate_threat_score(
    anomaly,
    threat
):

    score = 0.0


    # Anomaly
    if anomaly["is_anomaly"]:

        score += 40


    # Threat confidence
    confidence = (
        threat["confidence"]
    )

    score += confidence * 40


    # Keep between 0 and 100
    score = min(
        max(score, 0),
        100
    )


    return round(
        score,
        2
    )


if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=8000,
        debug=True
    )