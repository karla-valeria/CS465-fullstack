const express = require("express");
const router = express.Router();

// This is where we import the controllers we will route
const tripsController = require("../controllers/trips");

// define route for our trips endpoint
router
    .route("/trips")
    .get(tripsController.tripsList) // Get Method routes tripsList
    .post(tripsController.tripsAddTrip); // POST method Adds a Trip

// GET Method routes tripsFindByCode - requires parameter
// PUT Method routes tripsUpdateTrip - requires parameter
router
    .route("/trips/:tripCode")
    .get(tripsController.tripsFindByCode) // Get Method routes tripsFindByCode
    .put(tripsController.tripsUpdateTrip) // PUT method Updates a Trip

module.exports = router;
