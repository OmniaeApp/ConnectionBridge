const express = require("express");
const { asyncHandler } = require("../utils/async-handler");
const { availabilityPost } = require("../controller/availability.controller");

const availabilityRouter = express.Router();

availabilityRouter.post("/availability", asyncHandler(availabilityPost));

module.exports = { availabilityRouter };
