# NEUROSHIELD

## Predictive AI Firewall with Attack-Chain Intelligence
## and Zero-Trust Enforcement

NEUROSHIELD is a cybersecurity platform designed to combine:

- AI-based anomaly detection
- Threat classification
- Attack-chain intelligence
- Predictive threat analysis
- Dynamic threat scoring
- Identity-aware security
- Device-aware security
- Context-aware security
- Zero-Trust access control
- Firewall enforcement
- Automated incident response
- Security monitoring dashboard


# SYSTEM ARCHITECTURE

Android Application
        |
        v
Node.js Backend
        |
        +----------------------+
        |                      |
        v                      v
   MongoDB                 AI Engine
                              |
                    +---------+---------+
                    |         |         |
                    v         v         v
                Anomaly   Threat     Trust
                Detection Classification Score
                    |
                    v
              Risk Analysis
                    |
                    v
              Zero Trust
                    |
             +------+------+
             |      |      |
           ALLOW MONITOR DENY


# AI ENGINE

The AI engine contains:

models/
    anomaly_model.pkl
    threat_model.pkl

detection/
    anomaly_detection.py
    threat_classification.py

trust/
    trust_score.py

feature_engineering/
    extract_features.py

prediction_api.py


# INSTALLATION

## 1. Install Python dependencies

cd ai-engine

pip install -r requirements.txt


## 2. Generate ML models

python train_models.py


## 3. Start AI engine

python prediction_api.py

AI API:

http://localhost:8000


# API

GET /

GET /health

POST /predict


# Example AI Request

POST /predict

{
    "failed_logins": 8,
    "traffic_volume": 1500,
    "connection_count": 100,
    "unique_destinations": 20,
    "packet_rate": 70,
    "port_scan_count": 6,

    "malware_detected": true,
    "privilege_escalation": true,
    "lateral_movement": false,
    "data_exfiltration": false,

    "identity_risk": 60,
    "device_risk": 50,

    "identity_verified": true,
    "device_trusted": true,
    "unknown_location": false
}


# STARTING THE COMPLETE SYSTEM

Terminal 1:

cd ai-engine

python prediction_api.py


Terminal 2:

cd backend

npm install

npm start


# SERVICES

Node.js Backend:
http://localhost:5000

Python AI Engine:
http://localhost:8000


# AI DECISION FLOW

Security Event
      |
      v
Feature Extraction
      |
      v
Anomaly Detection
      |
      v
Threat Classification
      |
      v
Threat Score
      |
      v
Zero-Trust Trust Score
      |
      +------> ALLOW
      |
      +------> MONITOR
      |
      +------> DENY


# PROJECT STATUS

Backend API              READY
AI Prediction API        READY
Anomaly Detection        READY
Threat Classification    READY
Trust Engine             READY
Database Schema           READY
Firewall Integration      READY

For production deployment,
replace demonstration ML training
data with a properly validated
cybersecurity dataset and evaluate
the model using separate training,
validation and test sets.