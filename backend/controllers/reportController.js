const threatService =
    require("../services/threatService");

const firewallService =
    require("../services/firewallService");


exports.dashboard = async (
    req,
    res,
    next
) => {

    try {

        const threats =
            threatService.getThreats();

        const rules =
            firewallService.getRules();


        const critical =
            threats.filter(
                item =>
                    item.severity ===
                    "critical"
            ).length;


        const high =
            threats.filter(
                item =>
                    item.severity ===
                    "high"
            ).length;


        const medium =
            threats.filter(
                item =>
                    item.severity ===
                    "medium"
            ).length;


        const low =
            threats.filter(
                item =>
                    item.severity ===
                    "low"
            ).length;


        const blocked =
            threats.filter(
                item =>
                    item.recommendedResponse ===
                    "block_and_contain"
            ).length;


        let systemStatus =
            "normal";


        if (critical > 0) {

            systemStatus =
                "critical";

        } else if (high > 0) {

            systemStatus =
                "warning";
        }


        res.json({

            success: true,

            dashboard: {

                system:
                    "NEUROSHIELD",

                systemStatus,

                totalThreats:
                    threats.length,

                criticalThreats:
                    critical,

                highThreats:
                    high,

                mediumThreats:
                    medium,

                lowThreats:
                    low,

                automaticallyBlocked:
                    blocked,

                firewallRules:
                    rules.length,

                attackChainMonitoring:
                    true,

                predictiveAnalysis:
                    true,

                zeroTrust:
                    true
            },

            generatedAt:
                new Date()
        });

    } catch (error) {

        next(error);
    }
};