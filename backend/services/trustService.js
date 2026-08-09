function calculateTrustScore(data) {

    let score = 100;


    // Identity
    if (data.identityVerified === false) {
        score -= 35;
    }


    // Device
    if (data.deviceTrusted === false) {
        score -= 25;
    }


    // Context
    if (data.unknownLocation) {
        score -= 10;
    }


    // Authentication
    if (data.failedLogins >= 3) {
        score -= 15;
    }


    // Threat score
    if (data.threatScore >= 80) {
        score -= 40;
    } else if (data.threatScore >= 60) {
        score -= 25;
    } else if (data.threatScore >= 30) {
        score -= 10;
    }


    // Suspicious behavior
    if (data.suspiciousBehavior) {
        score -= 20;
    }


    return Math.max(
        0,
        Math.min(score, 100)
    );
}


// --------------------------------
// ZERO TRUST DECISION
// --------------------------------

function makeDecision(score) {

    if (score >= 80) {

        return {
            decision: "allow",
            reason:
                "Identity, device and context are trusted"
        };
    }


    if (score >= 50) {

        return {
            decision: "monitor",
            reason:
                "Access allowed with continuous monitoring"
        };
    }


    return {
        decision: "deny",
        reason:
            "Trust level is below Zero-Trust threshold"
    };
}


// --------------------------------
// EVALUATE
// --------------------------------

exports.evaluate = async (data) => {

    const trustScore =
        calculateTrustScore(data);

    const result =
        makeDecision(trustScore);

    return {

        trustScore,

        decision:
            result.decision,

        reason:
            result.reason,

        identityVerified:
            data.identityVerified !== false,

        deviceTrusted:
            data.deviceTrusted !== false,

        contextRisk:
            data.unknownLocation
                ? "high"
                : "normal",

        evaluatedAt:
            new Date()
    };
};