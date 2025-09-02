const express = require("express");
const {route} = require("express/lib/application");

const router =express.Router();
const adminController = require("../controllers/admin");


router.get("/add-product", adminController.getAddProducts );
router.post('/add-product', adminController.postAddProduct)

module.exports = router