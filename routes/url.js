const express = require("express");
const {handleGenerateNewShortURL,handleGetAnalytica} = require("../controllers/url")
const router = express.Router();

router.post("/" , handleGenerateNewShortURL );

router.get('/analytics/:shortId', handleGetAnalytica)

module.exports = router;