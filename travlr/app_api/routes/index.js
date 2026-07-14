const express = require("express");
const router = express.Router();
console.log("API Routes loaded");

// This is where we import the controllers we will route
const tripsController = require("../controllers/trips");

// define route for our trips endpoint
router
    .route("/trips")
    .get(tripsController.tripsList); // Get Method routes tripsList

// GET Method routes tripsFindByCode - requires parameter
router
    .route("/trips/:tripCode")
    .get(tripsController.tripsFindByCode); // Get Method routes tripsFindByCode

module.exports = router;
