const express = require("express");
const cors = require("cors");
const path = require("path");
const LeagueManager = require("./manager/LeagueManager");

const { handleCommand, league } = require("./index");

const app = express();

const leagueManager = new LeagueManager();
app.use(cors());
app.use(express.json());

// 🔥 SERVIR FRONTEND
app.use(express.static(path.join(__dirname, "public")));

// =======================
// API
// =======================
app.post("/command", (req, res) => {
  const { command } = req.body;

  try {
    const response = handleCommand(command);
    res.json({ response });
  } catch (err) {
    res.json({ response: "❌ Error: " + err.message });
  }
});



app.get("/fullPlayers", (req, res) => {
  res.json(leagueManager.getFullData());
});

app.get("/players", (req, res) => {
  res.json(league.getAllPlayers());
});

// =======================
app.listen(3000, () => {
  console.log("🚀 http://localhost:3000");
});