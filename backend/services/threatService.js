const threats = [];


// ---------------------------------------
// CALCULATE THREAT SCORE
// ---------------------------------------

function calculateThreatScore(data) {

    let score = 0;

    // Network indicators
    if (data.suspiciousIP) {
        score += 20;
    }

    if (data.unusualTraffic) {
        score += 15;
    }

    // Authentication
    if (data.failedLogins >= 3) {
        score += 15;
    }

    if (data.failedLogins >= 10) {
        score += 10;
    }

    // Malware
    if (data.malwareDetected) {
        score += 30;
    }

    // Identity compromise
    if (data.identityCompromised) {
        score += 20;
    }

    // Privilege escalation
    if (data.privilegeEscalation) {
        score += 20;
    }

    // Lateral movement
    if (data.lateralMovement) {
        score += 25;
    }

    // Data exfiltration
    if (data.dataExfiltration) {
        score += 30;
    }

    return Math.min(score, 100);
}


// ---------------------------------------
// SEVERITY
// ---------------------------------------

function getSeverity(score) {

    if (score >= 80) {
        return "critical";
    }

    if (score >= 60) {
        return "high";
    }

    if (score >= 30) {
        return "medium";
    }

    return "low";
}


// ---------------------------------------
// ATTACK CHAIN ANALYSIS
// ---------------------------------------

function determineAttackStage(data) {

    if (data.dataExfiltration) {
        return "data_exfiltration";
    }

    if (data.lateralMovement) {
        return "lateral_movement";
    }

    if (data.privilegeEscalation) {
        return "privilege_escalation";
    }

    if (data.malwareDetected) {
        return "execution";
    }

    if (data.identityCompromised) {
        return "credential_access";
    }

    if (data.suspiciousIP) {
        return "initial_access";
    }

    return "reconnaissance";
}


// ---------------------------------------
// NEXT ATTACK STAGE PREDICTION
// ---------------------------------------

function predictNextStage(stage) {

    const chain = {

        reconnaissance:
            "initial_access",

        initial_access:
            "credential_access",

        credential_access:
            "execution",

        execution:
            "privilege_escalation",

        privilege_escalation:
            "lateral_movement",

        lateral_movement:
            "data_exfiltration",

        data_exfiltration:
            "impact"
    };

    return chain[stage] || "unknown";
}


// ---------------------------------------
// RECOMMENDED RESPONSE
// ---------------------------------------

function recommendResponse(score) {

    if (score >= 80) {
        return "block_and_contain";
    }

    if (score >= 60) {
        return "block_and_monitor";
    }

    if (score >= 30) {
        return "monitor";
    }

    return "allow";
}


// ---------------------------------------
// MAIN ANALYSIS
// ---------------------------------------

exports.analyzeThreat = async (data) => {

    const score =
        calculateThreatScore(data);

    const severity =
        getSeverity(score);

    const currentStage =
        determineAttackStage(data);

    const predictedStage =
        predictNextStage(currentStage);

    const response =
        recommendResponse(score);

    const threat = {

        id:
            Date.now().toString(),

        sourceIP:
            data.sourceIP || "unknown",

        destinationIP:
            data.destinationIP || "unknown",

        deviceId:
            data.deviceId || null,

        userId:
            data.userId || null,

        type:
            data.type || "anomaly",

        currentStage,

        predictedNextStage:
            predictedStage,

        threatScore:
            score,

        severity,

        recommendedResponse:
            response,

        indicators: {

            suspiciousIP:
                !!data.suspiciousIP,

            unusualTraffic:
                !!data.unusualTraffic,

            malwareDetected:
                !!data.malwareDetected,

            identityCompromised:
                !!data.identityCompromised,

            privilegeEscalation:
                !!data.privilegeEscalation,

            lateralMovement:
                !!data.lateralMovement,

            dataExfiltration:
                !!data.dataExfiltration

        },

        status:
            "detected",

        createdAt:
            new Date()
    };

    threats.push(threat);

    return threat;
};


// GET ALL
exports.getThreats = () => {

    return threats;
};


// GET ONE
exports.getThreat = (id) => {

    return threats.find(
        threat => threat.id === id
    );
};