const trustService =
    require("../services/trustService");

exports.evaluate = async (
    req,
    res,
    next
) => {

    try {

        const result =
            await trustService.evaluate(
                req.body
            );

        res.json({

            success: true,

            message:
                "NEUROSHIELD Zero-Trust evaluation completed",

            result
        });

    } catch (error) {

        next(error);
    }
};