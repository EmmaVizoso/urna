const express = require("express");
const router = express.Router();
const Vote = require("../models/Vote");
const { parties, regions, ageGroups } = require("../parties");

/* Show the voting form */
router.get("/", (req, res) => {
    const partyOptions = parties.map(p => `<option value="${p.id}">${p.id} - ${p.name}</option>`).join("");
    const regionOptions = regions.map(r => `<option value="${r}">${r}</option>`).join("");
    const ageOptions = ageGroups.map(a => `<option value="${a}">${a}</option>`).join("");

    res.render("vote", { partyOptions, regionOptions, ageOptions });
});

/* Save the vote in MongoDB */
router.post("/", async (req, res) => {
    try {
        const vote = new Vote({
            party: req.body.party,
            region: req.body.region,
            ageGroup: req.body.ageGroup
        });
        await vote.save();
        res.render("voteConfirmation", { vote });
    } catch (e) {
        console.error(e);
        res.send("Error saving your vote.");
    }
});

module.exports = router;
