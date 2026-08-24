const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

// Active Blueprint Round sessions
const sessions = {};

app.use(express.json());


// ========================================
// SERVE BLUEPRINT ROUND WEBSITE
// ========================================

app.use(express.static(__dirname));


// ========================================
// TEST SERVER
// ========================================

app.get("/api/test", (req, res) => {

    res.json({
        status: "OK",
        message: "Blueprint Round server is working"
    });

});


// ========================================
// GET SESSION
// ========================================

app.get("/api/session/:code", (req, res) => {

    const code = req.params.code;

    console.log("GET SESSION:", code);

    console.log(
        "CURRENT SESSIONS:",
        Object.keys(sessions)
    );

    const session = sessions[code];

    if (!session) {

        return res.status(404).json({
            error: "Session not found",
            code: code,
            availableSessions: Object.keys(sessions)
        });

    }

    res.json(session);

});


// ========================================
// SAVE SESSION
// ========================================

app.post("/api/session/:code", (req, res) => {

    const code = req.params.code;

    console.log("SAVE SESSION:", code);

    sessions[code] = req.body;

    console.log(
        "CURRENT SESSIONS:",
        Object.keys(sessions)
    );

    res.json({
        success: true,
        code: code
    });

});


// ========================================
// START SERVER
// ========================================

app.listen(PORT, "0.0.0.0", () => {

    console.log("");
    console.log("================================");
    console.log(" BLUEPRINT ROUND SERVER");
    console.log("================================");
    console.log(`PORT: ${PORT}`);
    console.log(`LOCAL: http://localhost:${PORT}`);
    console.log("================================");
    console.log("");

});