const express = require("express");

const router =
    express.Router();

const controller =
    require("../controllers/reportController");

const auth =
    require("../middleware/authMiddleware");


router.get(
    "/dashboard",
    auth,
    controller.dashboard
);


module.exports = router;