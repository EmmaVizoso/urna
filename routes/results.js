const express = require("express");
const router = express.Router();
const Vote = require("../models/Vote");
const { parties } = require("../parties");

const TOTAL_SEATS = 350;
const MAJORITY = 176;

router.get("/", async (req, res) => {
    try {
        const votes = await Vote.find({});

        /* Count the votes of each party */
        const results = parties.map(p => {
            const count = votes.filter(v => v.party === p.id).length;
            return { id: p.id, color: p.color, votes: count };
        });

        /* Only count votes for parties in our list (blank votes included) */
        const total = results.reduce((sum, r) => sum + r.votes, 0);

        if (total === 0) {
            return res.render("results", { total, table: "", outcome: "No votes yet." });
        }

        results.forEach(r => r.percent = (r.votes / total) * 100);

        /* Seats: parties with at least 3% share the 350 seats in proportion to their votes.
           Blank votes count for the 3% but never get seats. */
        const getsSeats = r => r.id !== "Blank" && r.percent >= 3;
        const votesWithSeats = results.filter(getsSeats).reduce((sum, r) => sum + r.votes, 0);
        results.forEach(r => {
            r.seats = getsSeats(r) ? Math.round((r.votes / votesWithSeats) * TOTAL_SEATS) : 0;
        });

        /* Sort from most to fewest votes */
        results.sort((a, b) => b.votes - a.votes);

        /* Build the table */
        let table = "<table><tr><th>Party</th><th>Votes</th><th>%</th><th>Seats</th></tr>";
        results.forEach(r => {
            if (r.votes > 0) {
                table += `<tr>
                    <td><span class="color" style="background-color: ${r.color}; border: 1px solid #ccc"></span>${r.id}</td>
                    <td>${r.votes}</td>
                    <td>${r.percent.toFixed(1)}%</td>
                    <td>${r.id === "Blank" ? "-" : r.seats}</td>
                </tr>`;
            }
        });
        table += "</table>";

        /* Most likely outcome (only parties that won seats) */
        const ranking = results.filter(r => r.seats > 0).sort((a, b) => b.seats - a.seats);

        let outcome;
        if (ranking.length === 0) {
            outcome = "No party has enough votes to win seats yet.";
        } else {
            const winner = ranking[0];
            const tied = ranking.filter(r => r.seats === winner.seats);
            outcome = `${winner.id} would win with ${winner.seats} seats`;

            if (tied.length > 1) {
                const names = tied.map(r => r.id);
                const last = names.pop();
                outcome = `${names.join(", ")} and ${last} are tied with ${winner.seats} seats each.`;
            } else if (winner.seats >= MAJORITY) {
                outcome += " and an absolute majority.";
            } else {
                const partners = ranking.filter(r => r.id !== winner.id && winner.seats + r.seats >= MAJORITY);
                if (partners.length > 0) {
                    const options = partners.map(p => `${winner.id} + ${p.id} (${winner.seats + p.seats} seats)`).join(", ");
                    outcome += `, but would need a partner to reach ${MAJORITY}. Possible majorities: ${options}.`;
                } else {
                    outcome += `, but would need more than one partner to reach ${MAJORITY}.`;
                }
            }
        }

        res.render("results", { total, table, outcome });
    } catch (e) {
        console.error(e);
        res.send("Error loading results.");
    }
});

module.exports = router;
