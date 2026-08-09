const incidents = [];


// CREATE INCIDENT
exports.create = async (
    req,
    res,
    next
) => {

    try {

        const {
            title,
            description,
            severity,
            threatId,
            deviceId,
            response
        } = req.body;

        if (!title) {

            return res.status(400).json({

                success: false,

                message:
                    "Incident title is required"
            });
        }

        const incident = {

            id:
                Date.now().toString(),

            title,

            description:
                description || "",

            severity:
                severity || "medium",

            threatId:
                threatId || null,

            deviceId:
                deviceId || null,

            automatedResponse:
                response || "monitor",

            status:
                "open",

            createdAt:
                new Date()
        };

        incidents.push(incident);

        res.status(201).json({

            success: true,

            message:
                "Security incident created",

            incident
        });

    } catch (error) {

        next(error);
    }
};


// GET INCIDENTS
exports.getAll = async (
    req,
    res,
    next
) => {

    try {

        res.json({

            success: true,

            count:
                incidents.length,

            incidents
        });

    } catch (error) {

        next(error);
    }
};


// UPDATE
exports.update = async (
    req,
    res,
    next
) => {

    try {

        const incident =
            incidents.find(
                item =>
                    item.id ===
                    req.params.id
            );

        if (!incident) {

            return res.status(404).json({

                success: false,

                message:
                    "Incident not found"
            });
        }

        if (req.body.status) {

            incident.status =
                req.body.status;
        }

        if (req.body.response) {

            incident.automatedResponse =
                req.body.response;
        }

        incident.updatedAt =
            new Date();

        res.json({

            success: true,

            message:
                "Incident updated",

            incident
        });

    } catch (error) {

        next(error);
    }
};