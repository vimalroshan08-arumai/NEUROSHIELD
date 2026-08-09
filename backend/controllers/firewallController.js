const firewallService =
    require("../services/firewallService");


// CREATE
exports.createRule = async (
    req,
    res,
    next
) => {

    try {

        const rule =
            await firewallService.createRule(
                req.body
            );

        res.status(201).json({

            success: true,

            message:
                "Firewall rule created",

            rule
        });

    } catch (error) {

        next(error);
    }
};


// GET
exports.getRules = async (
    req,
    res,
    next
) => {

    try {

        const rules =
            firewallService.getRules();

        res.json({

            success: true,

            count:
                rules.length,

            rules
        });

    } catch (error) {

        next(error);
    }
};


// DELETE
exports.deleteRule = async (
    req,
    res,
    next
) => {

    try {

        const deleted =
            firewallService.deleteRule(
                req.params.id
            );

        if (!deleted) {

            return res.status(404).json({

                success: false,

                message:
                    "Firewall rule not found"
            });
        }

        res.json({

            success: true,

            message:
                "Firewall rule deleted"
        });

    } catch (error) {

        next(error);
    }
};


// CHECK TRAFFIC
exports.checkTraffic = async (
    req,
    res,
    next
) => {

    try {

        const result =
            firewallService.checkTraffic(
                req.body
            );

        res.json({

            success: true,

            result
        });

    } catch (error) {

        next(error);
    }
};