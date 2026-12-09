const express = require("express");
const fs = require("fs");

const app = express();

app.get("/", (req, res) => {
    res.type("text/plain");
    res.send(fs.readFileSync("main.luau", "utf8"));
});

app.listen(process.env.PORT || 3000);
