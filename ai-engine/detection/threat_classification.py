import os
import joblib
import numpy as np

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "..",
    "models",
    "threat_model.pkl"
)


class ThreatClassifier:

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

        probabilities = (
            self.model.predict_proba(
                features
            )[0]
        )

        classes = self.model.classes_

        confidence = float(
            np.max(probabilities)
        )

        return {
            "threat_type": str(prediction),
            "confidence": confidence,
            "probabilities": {
                str(cls): float(prob)
                for cls, prob in zip(
                    classes,
                    probabilities
                )
            }
        }


def classify_threat(features):

    classifier = ThreatClassifier()

    return classifier.predict(
        features
    )