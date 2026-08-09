const threatService =
    require("../services/threatService");

const notificationService =
    require("../services/notificationService");


exports.analyze = async (
    req,
    res,
    next
) => {

    try {

        const threat =
            await threatService.analyzeThreat(
                req.body
            );

        if (
            threat.severity === "critical" ||
            threat.severity === "high"
        ) {

            await notificationService.sendNotification({

                message:
                    `Threat detected. Score: ${threat.threatScore}. ` +
                    `Predicted next stage: ${threat.predictedNextStage}`,

                severity:
                    threat.severity
            });
        }

        res.status(201).json({

            success: true,

            message:
                "NEUROSHIELD threat analysis completed",

            threat
        });

    } catch (error) {

        next(error);
    }
};


exports.getAll = async (
    req,
    res,
    next
) => {

    try {

        const threats =
            threatService.getThreats();

        res.json({

            success: true,

            count:
                threats.length,

            threats
        });

    } catch (error) {

        next(error);
    }
};


exports.getOne = async (
    req,
    res,
    next
) => {

    try {

        const threat =
            threatService.getThreat(
                req.params.id
            );

        if (!threat) {

            return res.status(404).json({

                success: false,

                message:
                    "Threat not found"
            });
        }

        res.json({

            success: true,

            threat
        });

    } catch (error) {

        next(error);
    }
};