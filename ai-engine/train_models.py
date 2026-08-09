import os
import joblib
import numpy as np

from sklearn.ensemble import (
    IsolationForest,
    RandomForestClassifier
)


BASE_DIR = os.path.dirname(
    os.path.abspath(__file__)
)

MODEL_DIR = os.path.join(
    BASE_DIR,
    "models"
)

os.makedirs(
    MODEL_DIR,
    exist_ok=True
)


# ------------------------------------------------
# Generate demonstration security data
# ------------------------------------------------

np.random.seed(42)

normal_samples = 1000


X_normal = np.column_stack([

    np.random.randint(
        0, 3,
        normal_samples
    ),

    np.random.normal(
        500, 100,
        normal_samples
    ),

    np.random.randint(
        5, 50,
        normal_samples
    ),

    np.random.randint(
        1, 10,
        normal_samples
    ),

    np.random.normal(
        20, 5,
        normal_samples
    ),

    np.random.randint(
        0, 2,
        normal_samples
    ),

    np.zeros(
        normal_samples
    ),

    np.zeros(
        normal_samples
    ),

    np.zeros(
        normal_samples
    ),

    np.zeros(
        normal_samples
    ),

    np.random.uniform(
        0, 20,
        normal_samples
    ),

    np.random.uniform(
        0, 20,
        normal_samples
    )

])


# ------------------------------------------------
# Anomaly model
# ------------------------------------------------

anomaly_model = IsolationForest(

    n_estimators=150,

    contamination=0.08,

    random_state=42
)


anomaly_model.fit(
    X_normal
)


anomaly_path = os.path.join(
    MODEL_DIR,
    "anomaly_model.pkl"
)


joblib.dump(
    anomaly_model,
    anomaly_path
)


print(
    "Created:",
    anomaly_path
)


# ------------------------------------------------
# Threat classification training data
# ------------------------------------------------

attack_samples = 800


X_attack = []

y_attack = []


for _ in range(
    attack_samples
):

    failed_logins = np.random.randint(
        0, 15
    )

    traffic = np.random.normal(
        1000, 300
    )

    connections = np.random.randint(
        10, 150
    )

    destinations = np.random.randint(
        1, 30
    )

    packet_rate = np.random.normal(
        60, 20
    )

    port_scan = np.random.randint(
        0, 10
    )

    malware = np.random.randint(
        0, 2
    )

    privilege = np.random.randint(
        0, 2
    )

    lateral = np.random.randint(
        0, 2
    )

    exfiltration = np.random.randint(
        0, 2
    )

    identity_risk = np.random.uniform(
        0, 100
    )

    device_risk = np.random.uniform(
        0, 100
    )


    row = [

        failed_logins,
        traffic,
        connections,
        destinations,
        packet_rate,
        port_scan,
        malware,
        privilege,
        lateral,
        exfiltration,
        identity_risk,
        device_risk

    ]


    X_attack.append(
        row
    )


    # Simple training labels
    if exfiltration:

        label = "data_exfiltration"

    elif lateral:

        label = "lateral_movement"

    elif privilege:

        label = "privilege_escalation"

    elif malware:

        label = "malware"

    elif port_scan >= 5:

        label = "reconnaissance"

    elif failed_logins >= 5:

        label = "credential_attack"

    else:

        label = "normal"


    y_attack.append(
        label
    )


X_attack = np.array(
    X_attack
)


# ------------------------------------------------
# Threat model
# ------------------------------------------------

threat_model = RandomForestClassifier(

    n_estimators=200,

    max_depth=15,

    random_state=42,

    class_weight="balanced"
)


threat_model.fit(
    X_attack,
    y_attack
)


threat_path = os.path.join(
    MODEL_DIR,
    "threat_model.pkl"
)


joblib.dump(
    threat_model,
    threat_path
)


print(
    "Created:",
    threat_path
)


print("")
print(
    "NEUROSHIELD models generated successfully."
)