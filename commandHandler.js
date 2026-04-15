const LeagueManager = require("./manager/LeagueManager");
const BattleManager = require("./battle/BattleManager");

const league = new LeagueManager();
const battle = new BattleManager(league);

function handleCommand(input) {
  const args = input.split(" ");

  // TODO: pega aquí TODO tu código de handleCommand
}

module.exports = { handleCommand };