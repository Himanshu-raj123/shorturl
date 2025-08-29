const Url = require('../models/url')
const path = require('path');
const shortid = require('shortid')
const jwt = require('jsonwebtoken')

async function handleGenerateShortUrl(req, res) {
   if (!req.body.urlInput) return res.status(400).json({ error: "Url is required" })

   const allUrls = await Url.find();

   let exist = allUrls.find(elm => elm.redirectUrl === req.body.urlInput);

   // Always get user from JWT cookie
   let user = null;
   try {
      const token = jwt.verify(req.cookies.jwt, "HEllODEVELOPER");
      user = token.user;
   } catch (e) {}
   if (exist) {
      // Pass User object even when URL already exists
      return res.render('home', {
         id: exist.shortId,
         urls: allUrls,
         User: user, // Added User for modal/profile info
      })
   } else {
      const Id = shortid.generate();
      await Url.create({
         shortId: Id,
         redirectUrl: req.body.urlInput,
         visitedHistory: []
      })
      // Pass User object for new URL case
      return res.render('home', {
         id: Id,
         urls: allUrls,
         User: user, // Added User for modal/profile info
      })
   }
}

async function handleVisitShortUrl(req, res) {

   const id = req.params.shorturl;
   let urlobj = await Url.findOneAndUpdate(
      { shortId: id },
      {
         $push: {
            visitHistory: {
               timestamp: Date.now(),
            }
         }
      },
      { new: true }
   )
   if (!urlobj) {
      return res.status(404).send("Incorrect Origional URL");
   }

   return res.redirect(urlobj.redirectUrl);
}

async function handleHome(req, res) {
   const allUrls = await Url.find();
   // Get user from JWT cookie for home page
   let user = null;
   try {
      const token = jwt.verify(req.cookies.jwt, "HEllODEVELOPER");
      user = token.user;
   } catch (e) {}
   return res.render('home', {
      urls: allUrls,
      User: user, // Added User for modal/profile info
   })
}
module.exports = {
   handleGenerateShortUrl,
   handleVisitShortUrl,
   handleHome,
}
