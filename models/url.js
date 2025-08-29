const mongoose = require('mongoose')

const urlSchema = new mongoose.Schema({
   shortId: {
      type: String,
      unique: true,
      required: true
   },
   redirectUrl: {
      type: String,
      required: true,
   },
   visitHistory: [{ timestamp: { type: Number } }]
}, { timestamp: true })

const url = mongoose.model("urls",urlSchema)

module.exports = url