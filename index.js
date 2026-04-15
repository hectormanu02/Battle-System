const readline = require("readline");
const LeagueManager = require("./manager/LeagueManager");
const BattleManager = require("./battle/BattleManager");

// =============================
// 🔥 INSTANCIAS GLOBALES
// =============================
const league = new LeagueManager();
const battle = new BattleManager(league);

// =============================
// 🧠 HANDLE COMMAND (EXPORTABLE)
// =============================
function handleCommand(input) {
  const args = input.split(" ");

  // =============================
  // !battlemanager
  // =============================
  if (args[0] === "!battlemanager") {
    const sub = args[1];

    if (sub === "list") {
      return league.listPlayers();
    }

    if (sub === "register") {
      const id = args[2];
      const name = args[3] || `Player_${id}`;
      return league.registerPlayer(id, name);
    }

    if (sub === "rank") {
      const ranking = league.getRanking();

      let msg = "🏆 Ranking:\n";
      ranking.forEach((p, i) => {
        msg += `${i + 1}. ${p.name} → ${p.points} pts (W:${p.wins} L:${p.losses})\n`;
      });

      return msg;
    }

    return "❌ Comando battlemanager inválido";
  }

  // =============================
  // !battle
  // =============================
  if (args[0] === "!battle") {
    const idA = args[1];
    const idB = args[2];

    if (!idA || !idB) {
      return "❌ Uso: !battle <idA> <idB>";
    }

    const playerA = league.getPlayer(idA);
    const playerB = league.getPlayer(idB);

    if (!playerA || !playerB) {
      return "❌ Ambos jugadores deben estar registrados";
    }

    return battle.start(playerA, playerB);
  }

  // =============================
  // !b
  // =============================
  if (args[0] === "!b") {

    if (!battle.battle) return "❌ No hay batalla activa";

    const inputArg = args[1];
    const type = args[2]?.toLowerCase();

    // CANCEL
    if (inputArg === "cancel") {
      return battle.cancel();
    }

    // UNDO
    if (inputArg === "undo") {
      return battle.undo();
    }

    let side = null;

    // A / B
    if (inputArg === "A" || inputArg === "B") {
      side = inputArg;
    }
    // ID
    else if (battle.battle.A.info.id === inputArg) {
      side = "A";
    } else if (battle.battle.B.info.id === inputArg) {
      side = "B";
    }
    // Nombre
    else if (battle.battle.A.info.name.toLowerCase() === inputArg?.toLowerCase()) {
      side = "A";
    } else if (battle.battle.B.info.name.toLowerCase() === inputArg?.toLowerCase()) {
      side = "B";
    }

    // KO
    if (side && (type === "ko" || type === "k")) {
      return battle.ko(side);
    }

    // SWITCH
    if (side && (type === "switch" || type === "s")) {
      return battle.switch(side);
    }

    // END
    if (inputArg === "end") {
      const winnerInput = args[2];
      const remaining = parseInt(args[3]);

      let winnerSide = null;

      if (winnerInput === "A" || winnerInput === "B") {
        winnerSide = winnerInput;
      } else if (battle.battle.A.info.id === winnerInput) {
        winnerSide = "A";
      } else if (battle.battle.B.info.id === winnerInput) {
        winnerSide = "B";
      } else if (
        battle.battle.A.info.name.toLowerCase() === winnerInput?.toLowerCase()
      ) {
        winnerSide = "A";
      } else if (
        battle.battle.B.info.name.toLowerCase() === winnerInput?.toLowerCase()
      ) {
        winnerSide = "B";
      }

      if (!winnerSide || isNaN(remaining)) {
        return "❌ Uso: !b end <A|B|id|nombre> <remaining>";
      }

      return battle.end(winnerSide, remaining);
    }

    return "❌ Comando !b inválido";
  }

  return "❌ Comando no reconocido";
}

// =============================
// 🖥️ CLI SOLO SI SE EJECUTA DIRECTO
// =============================
if (require.main === module) {

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: ">> "
  });

  console.log("🔥 Sistema de Batallas iniciado");
  console.log("Escribe un comando...\n");

  rl.prompt();

  rl.on("line", (line) => {
    const input = line.trim();

    try {
      const response = handleCommand(input);
      if (response) console.log(response);
    } catch (err) {
      console.log("❌ Error:", err.message);
    }

    rl.prompt();
  });

  rl.on("close", () => {
    console.log("\n👋 Saliendo del sistema...");
    process.exit(0);
  });
}

// =============================
// 📦 EXPORTAR PARA API
// =============================
module.exports = {
  handleCommand,
  league
};