const express = require("express");

const router = express.Router();

router.post("/run", async (req, res) => {
  res.json({
    output: "Code Executed Successfully"
  });
});

module.exports = router;