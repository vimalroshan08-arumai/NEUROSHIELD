import numpy as np


FEATURE_NAMES = [
    "failed_logins",
    "traffic_volume",
    "connection_count",
    "unique_destinations",
    "packet_rate",
    "port_scan_count",
    "malware_indicator",
    "privilege_escalation",
    "lateral_movement",
    "data_exfiltration",
    "identity_risk",
    "device_risk"
]


def safe_number(value, default=0.0):
    try:
        return float(value)
    except (TypeError, ValueError):
        return default


def extract_features(data):
    """
    Convert incoming NEUROSHIELD security event
    into a fixed-size ML feature vector.
    """

    failed_logins = safe_number(
        data.get("failed_logins")
    )

    traffic_volume = safe_number(
        data.get("traffic_volume")
    )

    connection_count = safe_number(
        data.get("connection_count")
    )

    unique_destinations = safe_number(
        data.get("unique_destinations")
    )

    packet_rate = safe_number(
        data.get("packet_rate")
    )

    port_scan_count = safe_number(
        data.get("port_scan_count")
    )

    malware_indicator = int(
        bool(data.get("malware_detected", False))
    )

    privilege_escalation = int(
        bool(data.get("privilege_escalation", False))
    )

    lateral_movement = int(
        bool(data.get("lateral_movement", False))
    )

    data_exfiltration = int(
        bool(data.get("data_exfiltration", False))
    )

    identity_risk = safe_number(
        data.get("identity_risk")
    )

    device_risk = safe_number(
        data.get("device_risk")
    )

    features = np.array([
        failed_logins,
        traffic_volume,
        connection_count,
        unique_destinations,
        packet_rate,
        port_scan_count,
        malware_indicator,
        privilege_escalation,
        lateral_movement,
        data_exfiltration,
        identity_risk,
        device_risk
    ], dtype=float)

    return features


def feature_dict(data):
    vector = extract_features(data)

    return dict(
        zip(FEATURE_NAMES, vector.tolist())
    )