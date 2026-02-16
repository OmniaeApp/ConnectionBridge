const express = require("express");
const { availabilityRouter } = require("./availability.routes");

const routes = express.Router();

routes.get("/health", (req, res) => {
  res.json({
    ok: true,
    env: {
      TRAWEX_USER_ID: Boolean(process.env.TRAWEX_USER_ID),
      TRAWEX_USER_PASSWORD: Boolean(process.env.TRAWEX_USER_PASSWORD)
    }
  });
});

routes.use("/v1", availabilityRouter);

module.exports = { routes };
