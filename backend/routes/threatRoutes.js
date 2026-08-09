const express = require("express");

const router =
    express.Router();

const controller =
    require("../controllers/threatController");

const auth =
    require("../middleware/authMiddleware");


router.post(
    "/analyze",
    auth,
    controller.analyze
);


router.get(
    "/",
    auth,
    controller.getAll
);


router.get(
    "/:id",
    auth,
    controller.getOne
);


module.exports = router;