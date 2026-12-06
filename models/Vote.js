const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema({
    party: { type: String, required: true },
    region: { type: String, required: true },
    ageGroup: { type: String, required: true },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Vote", voteSchema);
