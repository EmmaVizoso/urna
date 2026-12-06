const express = require("express");
const router = express.Router();
const { parties } = require("../parties");

/* Uses the Wikipedia API to get a short description and logo of every party */
router.get("/", async (req, res) => {
    let cards = "";

    for (const party of parties) {
        /* The blank vote has no Wikipedia page */
        if (!party.wiki) continue;

        try {
            const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(party.wiki)}`, {
                headers: { "User-Agent": "Urna CMSC335 student project" }
            });
            const data = await response.json();

            const image = data.thumbnail ? `<img src="${data.thumbnail.source}" alt="${party.id} logo">` : "";
            const text = data.extract || "No description available.";

            cards += `<div class="card" style="border-top-color: ${party.color}">
                ${image}
                <h2>${party.id}</h2>
                <p><em>${party.name}</em></p>
                <p>${text}</p>
                <a href="https://en.wikipedia.org/wiki/${encodeURIComponent(party.wiki)}" target="_blank">Read more on Wikipedia</a>
            </div>`;
        } catch (e) {
            console.error(e);
            cards += `<div class="card"><h2>${party.id}</h2><p>Could not load information.</p></div>`;
        }
    }

    res.render("parties", { cards });
});

module.exports = router;
