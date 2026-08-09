const express = require("express");

const router =
    express.Router();

const controller =
    require("../controllers/incidentController");

const auth =
    require("../middleware/authMiddleware");


router.post(
    "/",
    auth,
    controller.create
);


router.get(
    "/",
    auth,
    controller.getAll
);


router.patch(
    "/:id",
    auth,
    controller.update
);


module.exports = router;