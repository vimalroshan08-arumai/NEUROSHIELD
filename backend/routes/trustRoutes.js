const express = require("express");

const router =
    express.Router();

const controller =
    require("../controllers/trustController");

const auth =
    require("../middleware/authMiddleware");


router.post(
    "/evaluate",
    auth,
    controller.evaluate
);


module.exports = router;