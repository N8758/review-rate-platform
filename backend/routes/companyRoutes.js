const express = require("express");

const {
    addCompany,
    getCompanies,
    getSingleCompany
} = require("../controllers/companyController");

const upload = require("../middleware/upload");

const router = express.Router();

router.post(
    "/",
    upload.single("logoFile"),
    addCompany
);

router.get(
    "/",
    getCompanies
);

router.get(
    "/:id",
    getSingleCompany
);

module.exports = router;