const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

// Store active Blueprint Round sessions
const sessions = {};

app.use(express.json());


// Serve index.html
app.use(express.static(__dirname));


// Get a session
app.get("/api/session/:code", (req, res) => {

    const code = req.params.code;

    if (!sessions[code]) {
        return res.status(404).json({
            error: "Session not found"
        });
    }

    res.json(sessions[code]);
});


// Save a session
app.post("/api/session/:code", (req, res) => {

    const code = req.params.code;

    sessions[code] = req.body;

    res.json({
        success: true
    });
});


app.listen(PORT, "0.0.0.0", () => {

    console.log("--------------------------------");
    console.log("BLUEPRINT ROUND SERVER");
    console.log(`http://localhost:${PORT}`);
    console.log("--------------------------------");

});