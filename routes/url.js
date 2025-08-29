const express = require('express');
const {handleGenerateShortUrl,handleVisitShortUrl,handleHome} = require('../controllers/url')

const router = express.Router();

router.post('/',handleGenerateShortUrl)
router.get('/',handleHome)
router.get('/:shorturl',handleVisitShortUrl)

module.exports = router