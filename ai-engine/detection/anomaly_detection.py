import os
import joblib
import numpy as np

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "..",
    "models",
    "anomaly_model.pkl"
)


class AnomalyDetector:

    def __init__(self):

        self.model = joblib.load(
            MODEL_PATH
        )

    def predict(self, features):

        features = np.asarray(
            features,
            dtype=float
        ).reshape(1, -1)

        prediction = self.model.predict(
            features
        )[0]

        score = self.model.decision_function(
            features
        )[0]

        is_anomaly = prediction == -1

        return {
            "is_anomaly": bool(is_anomaly),
            "anomaly_score": float(score)
        }


def detect_anomaly(features):

    detector = AnomalyDetector()

    return detector.predict(
        features
    )