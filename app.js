const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env"), quiet: true });
const express = require("express");
const mongoose = require("mongoose");

const votesRouter = require("./routes/votes");
const resultsRouter = require("./routes/results");
const partiesRouter = require("./routes/parties");

const portNumber = process.env.PORT || 5000;

/* ----- Express ----- */
const app = express();
app.set("views", path.resolve(__dirname, "templates"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.resolve(__dirname, "public")));

/* Main page */
app.get("/", (req, res) => {
    res.render("index");
});

/* Routers */
app.use("/vote", votesRouter);
app.use("/results", resultsRouter);
app.use("/parties", partiesRouter);

/* ----- Start server ----- */
async function main() {
    try {
        await mongoose.connect(process.env.MONGO_CONNECTION_STRING, { dbName: "UrnaDB" });
        app.listen(portNumber);
        console.log(`Web server started and running at http://localhost:${portNumber}`);
    } catch (e) {
        console.error(e);
    }
}

main();
