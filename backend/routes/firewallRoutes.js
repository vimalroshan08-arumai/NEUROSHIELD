const express = require("express");

const router =
    express.Router();

const controller =
    require("../controllers/firewallController");

const auth =
    require("../middleware/authMiddleware");

const role =
    require("../middleware/roleMiddleware");


router.post(
    "/rules",
    auth,
    role("admin"),
    controller.createRule
);


router.get(
    "/rules",
    auth,
    controller.getRules
);


router.delete(
    "/rules/:id",
    auth,
    role("admin"),
    controller.deleteRule
);


router.post(
    "/check",
    auth,
    controller.checkTraffic
);


module.exports = router;